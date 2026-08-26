export const platformStats = {
  totalWorkers: 1042,
  pendingVerifications: 4,
  activeBookings: 87,
  monthlyRevenue: "₹4.2L",
  totalCooperatives: 128,
};

export const pendingApplications = [
  {
    id: "APP2201",
    name: "Deepak Rao",
    skills: ["Electrician", "AC Repair"],
    experience: "3–5 years",
    cooperative: "Bhubaneswar Labour Cooperative",
    appliedOn: "2026-08-22",
    idVerified: true,
    certVerified: false,
  },
  {
    id: "APP2198",
    name: "Meena Devi",
    skills: ["Home Cleaning", "Caregiver"],
    experience: "1–3 years",
    cooperative: "Cuttack Workers Society",
    appliedOn: "2026-08-21",
    idVerified: true,
    certVerified: true,
  },
  {
    id: "APP2195",
    name: "Sanjay Verma",
    skills: ["Carpenter"],
    experience: "5+ years",
    cooperative: "Bhubaneswar Labour Cooperative",
    appliedOn: "2026-08-20",
    idVerified: false,
    certVerified: true,
  },
  {
    id: "APP2190",
    name: "Kavita Joshi",
    skills: ["Plumber", "Painter"],
    experience: "1–3 years",
    cooperative: "Puri Cooperative Federation",
    appliedOn: "2026-08-19",
    idVerified: true,
    certVerified: true,
  },
];

export const approvedWorkers = [
  { id: "W1042", name: "Ramesh Kumar", skills: ["Electrician"], rating: 4.8, jobsDone: 210, status: "active" },
  { id: "W1039", name: "Anita Sharma", skills: ["Home Cleaning"], rating: 4.9, jobsDone: 340, status: "active" },
  { id: "W1031", name: "Suresh Patel", skills: ["Plumber"], rating: 4.7, jobsDone: 180, status: "active" },
  { id: "W1027", name: "Vikram Singh", skills: ["AC Repair", "Electrician"], rating: 4.6, jobsDone: 95, status: "suspended" },
  { id: "W1020", name: "Priya Menon", skills: ["Caregiver"], rating: 4.9, jobsDone: 260, status: "active" },
];

export const allBookings = [
  { id: "BK1042", customer: "Priya Nair", service: "Electrician", worker: "Ramesh Kumar", amount: "₹350", status: "confirmed" },
  { id: "BK1039", customer: "Rohit Das", service: "Home Cleaning", worker: "Anita Sharma", amount: "₹399", status: "completed" },
  { id: "BK1031", customer: "Sneha Roy", service: "Plumber", worker: "Suresh Patel", amount: "₹280", status: "completed" },
  { id: "BK1027", customer: "Amit Ghosh", service: "AC Repair", worker: "Vikram Singh", amount: "₹450", status: "cancelled" },
  { id: "BK1055", customer: "Kiran Patra", service: "Caregiver", worker: "Priya Menon", amount: "₹500", status: "confirmed" },
];
