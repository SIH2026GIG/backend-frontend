import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, UserCheck, Users, CalendarClock, Home as HomeIcon, LogOut, TrendingUp } from "lucide-react";
import { pendingApplications } from "../data/admin";

const navItems = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard },
  { label: "Verify Workers", to: "/admin/verify", icon: UserCheck, badge: pendingApplications.length },
  { label: "Workers", to: "/admin/workers", icon: Users },
  { label: "Bookings", to: "/admin/bookings", icon: CalendarClock },
  { label: "Forecasting", to: "/admin/forecasting", icon: TrendingUp },
];

export default function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("aasra_admin_auth");
    navigate("/admin-login");
  };

  return (
    <div className="min-h-screen bg-brand-bg flex">
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-brand-black px-5 py-6">
        <div className="mb-1 px-1">
          <p className="font-display font-bold text-white text-lg">
            AASRA <span className="text-brand-orange">CONNECT</span>
          </p>
          <p className="text-[11px] text-white/40">Cooperative Federation Admin</p>
        </div>

        <nav className="flex flex-col gap-1 mt-6">
          {navItems.map(({ label, to, icon: Icon, badge }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active ? "bg-brand-orange text-white" : "text-white/70 hover:bg-white/10"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={18} />
                  {label}
                </span>
                {badge > 0 && (
                  <span className={`text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center ${
                    active ? "bg-white text-brand-orange" : "bg-brand-orange text-white"
                  }`}>
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/"
          className="mt-auto flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:bg-white/10 transition-colors"
        >
          <HomeIcon size={18} />
          Back to Website
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:bg-white/10 hover:text-red-400 transition-colors"
        >
          <LogOut size={18} />
          Log Out
        </button>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-brand-black px-5 py-3 flex items-center justify-between z-40">
        <p className="font-display font-bold text-white text-sm">
          AASRA <span className="text-brand-orange">CONNECT</span> <span className="text-white/40 font-normal">Admin</span>
        </p>
        <Link to="/" className="text-white/60 text-xs font-medium">Exit</Link>
      </div>

      <div className="flex-1 min-w-0">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-8 pt-20 lg:pt-8 pb-24 lg:pb-8">{children}</div>
      </div>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-black/10 flex items-center justify-around py-2.5 z-40">
        {navItems.map(({ label, to, icon: Icon, badge }) => {
          const active = location.pathname === to;
          return (
            <Link key={to} to={to} className="relative flex flex-col items-center gap-1 px-3">
              <Icon size={20} className={active ? "text-brand-orange" : "text-brand-gray"} />
              <span className={`text-[10px] font-medium ${active ? "text-brand-orange" : "text-brand-gray"}`}>
                {label}
              </span>
              {badge > 0 && (
                <span className="absolute -top-0.5 right-1 w-3.5 h-3.5 bg-brand-orange rounded-full text-[8px] text-white flex items-center justify-center font-bold">
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
