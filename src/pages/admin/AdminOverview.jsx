import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, UserCheck, CalendarClock, Wallet, Building2, ArrowRight } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import { platformStats, pendingApplications, allBookings } from "../../data/admin";
import { api } from "../../lib/api";

export default function AdminOverview() {
  const [overview, setOverview] = useState({
    platformStats,
    pendingApplications,
    bookings: allBookings,
  });

  useEffect(() => {
    api("/admin/overview").then(setOverview).catch(() => null);
  }, []);

  return (
    <AdminLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Federation Overview</h1>
      <p className="text-sm text-brand-gray mt-1">Platform-wide stats across all cooperative societies.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        <StatCard icon={Users} label="Total Verified Workers" value={overview.platformStats.totalWorkers.toLocaleString()} />
        <StatCard icon={UserCheck} label="Pending Verifications" value={overview.platformStats.pendingVerifications} highlight />
        <StatCard icon={CalendarClock} label="Active Bookings" value={overview.platformStats.activeBookings} />
        <StatCard icon={Wallet} label="Monthly Revenue" value={overview.platformStats.monthlyRevenue} />
        <StatCard icon={Building2} label="Cooperative Societies" value={overview.platformStats.totalCooperatives} />
      </div>

      {/* Pending verifications preview */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg text-brand-black">Pending Verifications</h2>
          <Link to="/admin/verify" className="text-sm font-semibold text-brand-orange inline-flex items-center gap-1 hover:gap-1.5 transition-all">
            Review All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="bg-white rounded-2xl border border-black/10 divide-y divide-black/5">
          {overview.pendingApplications.slice(0, 3).map((app) => (
            <div key={app.id} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-brand-black">{app.name}</p>
                <p className="text-xs text-brand-gray mt-0.5">{app.skills.join(", ")} · {app.cooperative}</p>
              </div>
              <span className="text-xs font-medium text-brand-gray bg-neutral-100 px-2.5 py-1 rounded-full">
                {new Date(app.appliedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent bookings preview */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg text-brand-black">Recent Platform Bookings</h2>
          <Link to="/admin/bookings" className="text-sm font-semibold text-brand-orange inline-flex items-center gap-1 hover:gap-1.5 transition-all">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="bg-white rounded-2xl border border-black/10 divide-y divide-black/5">
          {overview.bookings.slice(0, 3).map((b) => (
            <div key={b.id} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-brand-black">{b.service}</p>
                <p className="text-xs text-brand-gray mt-0.5">{b.customer} · {b.worker}</p>
              </div>
              <span className="text-sm font-semibold text-brand-black">{b.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({ icon: Icon, label, value, highlight }) {
  return (
    <div className={`rounded-2xl border p-5 ${highlight ? "bg-brand-orange/10 border-brand-orange/30" : "bg-white border-black/10"}`}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${highlight ? "bg-brand-orange text-white" : "bg-neutral-100 text-brand-black"}`}>
        <Icon size={18} />
      </div>
      <p className="font-display font-bold text-2xl text-brand-black">{value}</p>
      <p className="text-xs text-brand-gray mt-0.5">{label}</p>
    </div>
  );
}
