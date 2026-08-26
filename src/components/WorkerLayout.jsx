import { Link, useLocation, useNavigate } from "react-router-dom";
import { BadgeCheck, BriefcaseBusiness, Home as HomeIcon, LogOut, User, Wallet } from "lucide-react";
import Logo from "./Logo";

const navItems = [
  { label: "Jobs", to: "/worker-dashboard", icon: BriefcaseBusiness },
  { label: "Earnings", to: "/worker-dashboard#earnings", icon: Wallet },
  { label: "Verification", to: "/worker-onboarding", icon: BadgeCheck },
  { label: "Profile", to: "/dashboard/profile", icon: User },
];

export default function WorkerLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("aasra_token");
    localStorage.removeItem("aasra_user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-brand-bg flex">
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white border-r border-black/5 px-5 py-6">
        <Link to="/" className="mb-8 px-1">
          <Logo />
        </Link>

        <nav className="flex flex-col gap-1">
          {navItems.map(({ label, to, icon: Icon }) => {
            const active = location.pathname === to.split("#")[0];
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active ? "bg-brand-orange/10 text-brand-orange" : "text-brand-ink/80 hover:bg-neutral-100"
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
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut size={18} />
          Log Out
        </button>
      </aside>

      <div className="flex-1 min-w-0 pb-20 lg:pb-0">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 py-8">{children}</div>
      </div>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-black/10 flex items-center justify-around py-2.5 z-40">
        {navItems.map(({ label, to, icon: Icon }) => {
          const active = location.pathname === to.split("#")[0];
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
