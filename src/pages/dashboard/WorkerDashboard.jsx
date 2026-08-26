import { Link, useNavigate } from "react-router-dom";
import { BadgeCheck, CalendarClock, ClipboardList, IndianRupee, LogOut, Star } from "lucide-react";
import WorkerLayout from "../../components/WorkerLayout";
import { getCurrentUser } from "../../lib/api";

export default function WorkerDashboard() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    localStorage.removeItem("aasra_token");
    localStorage.removeItem("aasra_user");
    navigate("/");
  };

  return (
    <WorkerLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Worker Dashboard</h1>
      <p className="text-sm text-brand-gray mt-1">
        Welcome{user?.name ? `, ${user.name}` : ""}. Manage your worker profile and service requests.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        <StatCard icon={BadgeCheck} label="Verification" value="Pending" />
        <StatCard icon={CalendarClock} label="Assigned Jobs" value="0" />
        <StatCard icon={IndianRupee} label="This Month" value="Rs 0" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mt-8">
        <div className="bg-white rounded-2xl border border-black/10 p-6">
          <h2 className="font-display font-semibold text-lg text-brand-black">Assigned Jobs</h2>
          <p className="text-sm text-brand-gray mt-1">No active jobs assigned yet. New customer bookings will appear here after admin allocation.</p>
        </div>
        <div id="earnings" className="bg-white rounded-2xl border border-black/10 p-6">
          <h2 className="font-display font-semibold text-lg text-brand-black">Earnings</h2>
          <p className="text-sm text-brand-gray mt-1">Track completed work, payouts, ratings, and cooperative deductions here.</p>
          <div className="flex items-center gap-2 mt-4 text-sm text-brand-ink">
            <Star size={15} className="text-brand-orange fill-brand-orange" /> Rating will unlock after first completed service.
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-2xl border border-black/10 p-6">
        <div className="flex items-start gap-3">
          <ClipboardList size={22} className="text-brand-orange shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display font-semibold text-lg text-brand-black">Verification Status</h2>
            <p className="text-sm text-brand-gray mt-1">
              Complete worker verification if you have not submitted your skills and documents yet. Admin approval will activate your profile.
            </p>
            <Link
              to="/worker-onboarding"
              className="inline-flex items-center justify-center mt-4 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-5 py-3 rounded-xl transition-colors"
            >
              Continue Verification
            </Link>
          </div>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700"
      >
        <LogOut size={16} /> Log Out
      </button>
    </WorkerLayout>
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
