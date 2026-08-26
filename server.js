import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, "data");
const dbPath = join(dataDir, "db.json");
const port = Number(process.env.PORT || 4000);

const seed = {
  users: [
    { id: "USR1001", role: "customer", name: "Priya Nair", phone: "+91 98765 11111", email: "customer@aasra.test", password: "password123" },
    { id: "USR1002", role: "worker", name: "Ramesh Kumar", phone: "+91 98765 43210", email: "worker@aasra.test", password: "password123" },
  ],
  admins: [{ id: "ADM1", email: "admin@aasraconnect.coop", password: "admin123", name: "Federation Admin" }],
  workers: [
    { id: "W1042", name: "Ramesh Kumar", skills: ["Electrician"], rating: 4.8, reviews: 120, phone: "+91 98765 43210", status: "active", jobsDone: 210 },
    { id: "W1039", name: "Anita Sharma", skills: ["Home Cleaning"], rating: 4.9, reviews: 140, phone: "+91 99887 66554", status: "active", jobsDone: 340 },
    { id: "W1031", name: "Suresh Patel", skills: ["Plumber"], rating: 4.7, reviews: 95, phone: "+91 91234 56789", status: "active", jobsDone: 180 },
    { id: "W1027", name: "Vikram Singh", skills: ["AC Repair", "Electrician"], rating: 4.6, reviews: 80, phone: "+91 90909 80808", status: "suspended", jobsDone: 95 },
    { id: "W1020", name: "Priya Menon", skills: ["Caregiver"], rating: 4.9, reviews: 86, phone: "+91 98765 22222", status: "active", jobsDone: 260 },
  ],
  applications: [
    { id: "APP2201", name: "Deepak Rao", skills: ["Electrician", "AC Repair"], experience: "3-5 years", cooperative: "Bhubaneswar Labour Cooperative", appliedOn: "2026-08-22", idVerified: true, certVerified: false, status: "pending" },
    { id: "APP2198", name: "Meena Devi", skills: ["Home Cleaning", "Caregiver"], experience: "1-3 years", cooperative: "Cuttack Workers Society", appliedOn: "2026-08-21", idVerified: true, certVerified: true, status: "pending" },
  ],
  bookings: [
    { id: "BK1042", customerId: "USR1001", customer: "Priya Nair", service: "Electrician", workerName: "Ramesh Kumar", date: "2026-08-27", time: "11:00 AM", address: "Plot No. 123, Kalinga Nagar, Bhubaneswar, Odisha", amount: "From Rs 250", status: "confirmed" },
    { id: "BK1039", customerId: "USR1001", customer: "Priya Nair", service: "Home Cleaning", workerName: "Anita Sharma", date: "2026-08-15", time: "9:00 AM", address: "Flat 4B, Green Residency, Bhubaneswar, Odisha", amount: "From Rs 399", status: "completed" },
  ],
  reviews: [],
};

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
  });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

async function loadDb() {
  await mkdir(dataDir, { recursive: true });
  try {
    return JSON.parse(await readFile(dbPath, "utf8"));
  } catch {
    await writeFile(dbPath, JSON.stringify(seed, null, 2));
    return structuredClone(seed);
  }
}

async function saveDb(db) {
  await writeFile(dbPath, JSON.stringify(db, null, 2));
}

function publicUser(user) {
  const { password: _password, ...safe } = user;
  return safe;
}

function tokenFor(subject) {
  return Buffer.from(JSON.stringify({ id: subject.id, role: subject.role || "admin" })).toString("base64url");
}

function id(prefix) {
  return `${prefix}${crypto.randomInt(100000, 999999)}`;
}

function pickWorker(workers, serviceName) {
  return workers.find((worker) => worker.status === "active" && worker.skills.includes(serviceName)) || workers.find((worker) => worker.status === "active");
}

const routes = {
  "GET /api/health": async () => ({ ok: true, service: "aasra-connect-api" }),
  "POST /api/auth/signup": async (db, req) => {
    const body = await readBody(req);
    if (!body.name || !body.email || !body.phone || !body.password || !body.role) return [400, { error: "All fields are required." }];
    if (db.users.some((user) => user.email.toLowerCase() === body.email.toLowerCase())) return [409, { error: "An account with this email already exists." }];
    const user = { id: id("USR"), role: body.role, name: body.name.trim(), phone: body.phone.trim(), email: body.email.trim().toLowerCase(), password: body.password };
    db.users.push(user);
    await saveDb(db);
    return [201, { token: tokenFor(user), user: publicUser(user) }];
  },
  "POST /api/auth/login": async (db, req) => {
    const body = await readBody(req);
    const user = db.users.find((candidate) => candidate.email.toLowerCase() === String(body.email || "").toLowerCase() && candidate.role === body.role);
    if (!user || user.password !== body.password) return [401, { error: "Invalid email, password, or role." }];
    return { token: tokenFor(user), user: publicUser(user) };
  },
  "POST /api/admin/login": async (db, req) => {
    const body = await readBody(req);
    const admin = db.admins.find((candidate) => candidate.email.toLowerCase() === String(body.email || "").toLowerCase());
    if (!admin || admin.password !== body.password) return [401, { error: "Invalid admin credentials." }];
    return { token: tokenFor(admin), admin: publicUser(admin) };
  },
  "GET /api/bookings": async (db) => db.bookings,
  "POST /api/bookings": async (db, req) => {
    const body = await readBody(req);
    const worker = pickWorker(db.workers, body.serviceName);
    if (!worker) return [409, { error: "No active workers are available right now." }];
    const booking = {
      id: id("BK"),
      customerId: body.customerId || "guest",
      customer: body.customer || "Guest Customer",
      service: body.serviceName,
      workerName: worker.name,
      workerPhone: worker.phone,
      workerRating: worker.rating,
      workerReviews: worker.reviews,
      date: body.date,
      time: body.time,
      address: body.address,
      notes: body.notes || "",
      payment: body.payment,
      amount: body.amount,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
    db.bookings.unshift(booking);
    await saveDb(db);
    return [201, booking];
  },
  "POST /api/worker-applications": async (db, req) => {
    const body = await readBody(req);
    const application = {
      id: id("APP"),
      name: body.fullName,
      skills: body.skills || [],
      experience: body.experience,
      cooperative: body.cooperative || "Independent Worker",
      address: body.address,
      documents: body.documents || {},
      appliedOn: new Date().toISOString().slice(0, 10),
      idVerified: Boolean(body.documents?.idProof),
      certVerified: Boolean(body.documents?.certificate),
      status: "pending",
    };
    db.applications.unshift(application);
    await saveDb(db);
    return [201, application];
  },
  "GET /api/admin/overview": async (db) => ({
    platformStats: {
      totalWorkers: db.workers.length,
      pendingVerifications: db.applications.filter((app) => app.status === "pending").length,
      activeBookings: db.bookings.filter((booking) => booking.status === "confirmed").length,
      monthlyRevenue: "Rs 4.2L",
      totalCooperatives: new Set(db.applications.map((app) => app.cooperative).filter(Boolean)).size || 1,
    },
    pendingApplications: db.applications.filter((app) => app.status === "pending"),
    workers: db.workers,
    bookings: db.bookings,
  }),
  "PATCH /api/admin/applications": async (db, req, url) => {
    const body = await readBody(req);
    const appId = url.searchParams.get("id");
    const application = db.applications.find((candidate) => candidate.id === appId);
    if (!application) return [404, { error: "Application not found." }];
    application.status = body.status;
    if (body.status === "approved") {
      db.workers.unshift({ id: id("W"), name: application.name, skills: application.skills, rating: 5, reviews: 0, phone: "+91 90000 00000", status: "active", jobsDone: 0 });
    }
    await saveDb(db);
    return application;
  },
  "POST /api/reviews": async (db, req) => {
    const body = await readBody(req);
    const review = { id: id("RV"), bookingId: body.bookingId, rating: body.rating, comment: body.comment || "", createdAt: new Date().toISOString() };
    db.reviews.push(review);
    await saveDb(db);
    return [201, review];
  },
};

createServer(async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 204, {});
  const url = new URL(req.url, `http://${req.headers.host}`);
  const key = `${req.method} ${url.pathname}`;
  const handler = routes[key];
  if (!handler) return send(res, 404, { error: "Route not found." });
  try {
    const db = await loadDb();
    const result = await handler(db, req, url);
    const [status, body] = Array.isArray(result) && Number.isInteger(result[0]) ? result : [200, result];
    send(res, status, body);
  } catch (error) {
    send(res, 500, { error: error.message || "Server error." });
  }
}).listen(port, () => {
  console.log(`AASRA Connect API running on http://localhost:${port}`);
});
