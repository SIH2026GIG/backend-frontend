import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarClock, Wallet, ClipboardCheck, ArrowRight, MapPin, Clock } from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";
import StatusBadge from "../../components/StatusBadge";
import { bookings as fallbackBookings } from "../../data/bookings";
import { api } from "../../lib/api";

export default function DashboardOverview() {
  const [bookings, setBookings] = useState(fallbackBookings);

  useEffect(() => {
    api("/bookings").then(setBookings).catch(() => setBookings(fallbackBookings));
  }, []);

  const upcoming = bookings.filter((b) => b.status === "confirmed");
  const completedCount = bookings.filter((b) => b.status === "completed").length;

  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Welcome back 👋</h1>
      <p className="text-sm text-brand-gray mt-1">Here's what's happening with your services.</p>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        <StatCard icon={CalendarClock} label="Upcoming Bookings" value={upcoming.length} />
        <StatCard icon={ClipboardCheck} label="Completed Services" value={completedCount} />
        <StatCard icon={Wallet} label="Wallet Balance" value="₹421" />
      </div>

      {/* Upcoming booking highlight */}
      {upcoming.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display font-semibold text-lg text-brand-black mb-3">Upcoming Booking</h2>
          {upcoming.slice(0, 1).map((b) => (
            <div key={b.id} className="bg-white rounded-2xl border border-black/10 p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-brand-black">{b.service}</p>
                  <p className="text-sm text-brand-gray">with {b.workerName}</p>
                </div>
                <StatusBadge status={b.status} />
              </div>
              <div className="space-y-1.5 text-sm text-brand-gray">
                <p className="flex items-center gap-2">
                  <Clock size={14} /> {new Date(b.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}, {b.time}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={14} /> {b.address}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recent bookings */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg text-brand-black">Recent Bookings</h2>
          <Link
            to="/dashboard/bookings"
            className="text-sm font-semibold text-brand-orange inline-flex items-center gap-1 hover:gap-1.5 transition-all"
          >
            View All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-black/10 divide-y divide-black/5">
          {bookings.slice(0, 3).map((b) => (
            <div key={b.id} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-brand-black">{b.service}</p>
                <p className="text-xs text-brand-gray mt-0.5">
                  {new Date(b.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · {b.workerName}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-brand-black">{b.amount}</span>
                <StatusBadge status={b.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Link
        to="/services"
        className="mt-8 flex items-center justify-between bg-brand-black text-white rounded-2xl px-6 py-5 hover:bg-black transition-colors"
      >
        <div>
          <p className="font-display font-semibold">Need another service?</p>
          <p className="text-sm text-white/60 mt-0.5">Browse verified cooperative workers near you.</p>
        </div>
        <ArrowRight size={20} />
      </Link>
    </DashboardLayout>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-white rounded-2xl border border-black/10 p-5">
      <div className="w-10 h-10 rounded-xl bg-brand-orange/15 flex items-center justify-center mb-3">
        <Icon size={18} className="text-brand-orange" />
      </div>
      <p className="font-display font-bold text-2xl text-brand-black">{value}</p>
      <p className="text-xs text-brand-gray mt-0.5">{label}</p>
    </div>
  );
}
