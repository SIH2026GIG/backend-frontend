import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, CalendarClock, Wallet, User, Home as HomeIcon, AlertTriangle } from "lucide-react";
import Logo from "./Logo";

const navItems = [
  { label: "Overview", to: "/dashboard", icon: LayoutDashboard },
  { label: "Bookings", to: "/dashboard/bookings", icon: CalendarClock },
  { label: "SOS", to: "/emergency", icon: AlertTriangle, danger: true },
  { label: "Wallet", to: "/dashboard/wallet", icon: Wallet },
  { label: "Profile", to: "/dashboard/profile", icon: User },
];

export default function DashboardLayout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-brand-bg flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white border-r border-black/5 px-5 py-6">
        <Link to="/" className="mb-8 px-1">
          <Logo />
        </Link>

        <nav className="flex flex-col gap-1">
          {navItems.map(({ label, to, icon: Icon, danger }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  danger
                    ? "text-red-600 hover:bg-red-50"
                    : active
                    ? "bg-brand-orange/10 text-brand-orange"
                    : "text-brand-ink/80 hover:bg-neutral-100"
                }`}
              >
                <Icon size={18} />
                {label}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/"
          className="mt-auto flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-brand-gray hover:bg-neutral-100 transition-colors"
        >
          <HomeIcon size={18} />
          Back to Website
        </Link>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0 pb-20 lg:pb-0">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 py-8">{children}</div>
      </div>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-black/10 flex items-center justify-around py-2.5 z-40">
        {navItems.map(({ label, to, icon: Icon, danger }) => {
          const active = location.pathname === to;
          if (danger) {
            return (
              <Link key={to} to={to} className="flex flex-col items-center gap-1 px-3 -mt-6">
                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/30">
                  <Icon size={20} className="text-white" />
                </div>
                <span className="text-[10px] font-semibold text-red-600">{label}</span>
              </Link>
            );
          }
          return (
            <Link key={to} to={to} className="flex flex-col items-center gap-1 px-3">
              <Icon size={20} className={active ? "text-brand-orange" : "text-brand-gray"} />
              <span className={`text-[10px] font-medium ${active ? "text-brand-orange" : "text-brand-gray"}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
