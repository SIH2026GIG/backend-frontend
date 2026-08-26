# AASRA Connect

AASRA Connect is a service marketplace for households, verified cooperative workers, and federation admins. The app now includes a React/Vite frontend plus a Node.js backend API with local JSON persistence for demo and hackathon use.

## What Works

- Customer and worker signup/login
- Separate customer dashboard and worker dashboard
- Admin login and protected admin dashboard
- Service booking with automatic active-worker assignment
- Worker verification application submission
- Admin approval/rejection for worker applications
- Admin worker directory and platform booking views
- Review submission endpoint
- Local file-backed demo database

## Tech Stack

- Frontend: React, Vite, React Router, Tailwind CSS, lucide-react
- Backend: Node.js HTTP server, no external backend framework
- Demo database: `data/db.json`

## Local Setup

Install dependencies:

```bash
npm install
```

Start the backend API:

```bash
npm run api
```

Start the frontend in another terminal:

```bash
npm run dev
```

Open:

- Frontend: `http://127.0.0.1:5173`
- API health check: `http://localhost:4000/api/health`

## Demo Credentials

Customer:

```text
customer@aasra.test
password123
```

Worker:

```text
worker@aasra.test
password123
```

Admin:

```text
admin@aasraconnect.coop
admin123
```

Admin login is available at:

```text
/admin-login
```

## Backend API

The backend lives in `server.js` and runs on port `4000` by default.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | API health check |
| POST | `/api/auth/signup` | Create customer or worker account |
| POST | `/api/auth/login` | Login customer or worker |
| POST | `/api/admin/login` | Login federation admin |
| GET | `/api/bookings` | List bookings |
| POST | `/api/bookings` | Create booking and assign worker |
| POST | `/api/worker-applications` | Submit worker verification application |
| GET | `/api/admin/overview` | Admin stats, applications, workers, bookings |
| PATCH | `/api/admin/applications?id=APP_ID` | Approve or reject worker application |
| POST | `/api/reviews` | Submit service rating |

## Data Storage

On first API start, the backend creates:

```text
data/db.json
```

That file is intentionally ignored by Git because it is local runtime data.

For production, replace this file store with PostgreSQL, MongoDB, or Supabase.

## Payment Status

UPI payment is not integrated yet. The current booking flow records the selected payment method only.

Recommended production path:

1. Add Razorpay, Cashfree, PhonePe PG, or PayU.
2. Create payment orders from the backend.
3. Open checkout from web/mobile.
4. Verify payment signatures on the backend.
5. Mark bookings as paid only after verified payment success.

## Deployment

Simple production-friendly setup:

- Frontend: Vercel, Netlify, or Cloudflare Pages
- Backend: Render, Railway, Fly.io, Azure App Service, or AWS/GCP
- Database: Supabase PostgreSQL, Neon, Railway PostgreSQL, or MongoDB Atlas
- File uploads: S3, Cloudinary, Firebase Storage, or Supabase Storage

Set `VITE_API_BASE` for the frontend when the backend is hosted separately:

```text
VITE_API_BASE=https://your-api-domain.com/api
```

## Mobile App Plan

The fastest mobile app path is Expo React Native using the same backend API.

Recommended screens:

- Customer login/signup
- Service listing and booking
- Booking tracking
- Worker login/signup
- Worker verification and assigned jobs
- Admin can remain web-first unless required on mobile

## Production TODO

- Hash passwords with bcrypt or argon2
- Replace demo tokens with signed JWTs
- Add role-based route protection on backend endpoints
- Add real database schema and migrations
- Add OTP login for phone numbers
- Add real file uploads for worker documents
- Add UPI/payment gateway integration
- Add notifications through SMS, WhatsApp, email, or push
- Add tests for auth, booking, and admin workflows
