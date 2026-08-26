import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, ShieldCheck, X } from "lucide-react";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const links = [
    { label: t("nav_home"), to: "/" },
    { label: t("nav_services"), to: "/services" },
    { label: t("nav_for_workers"), to: "/for-workers" },
    { label: t("nav_for_cooperatives"), to: "/#for-cooperatives" },
    { label: t("nav_about"), to: "/#about" },
    { label: t("nav_support"), to: "/#support" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-black/5">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="text-sm font-medium text-brand-ink/80 hover:text-brand-orange transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <LanguageSwitcher />
          <Link to="/login" className="text-sm font-semibold px-4 py-2 rounded-lg border border-black/15 hover:border-black/30 transition-colors">
            {t("nav_login")}
          </Link>
          <Link to="/admin-login" className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg border border-brand-orange/40 text-brand-orange hover:bg-brand-orange/10 transition-colors">
            <ShieldCheck size={15} /> Admin
          </Link>
          <Link to="/signup" className="text-sm font-semibold px-4 py-2 rounded-lg bg-brand-black text-white hover:bg-black transition-colors">
            {t("nav_signup")}
          </Link>
        </div>

        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-black/5 bg-white px-5 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link key={l.label} to={l.to} className="text-sm font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="pt-1">
            <LanguageSwitcher />
          </div>
          <div className="flex gap-3 pt-2">
            <Link to="/login" className="flex-1 text-center text-sm font-semibold px-4 py-2 rounded-lg border border-black/15" onClick={() => setOpen(false)}>{t("nav_login")}</Link>
            <Link to="/admin-login" className="flex-1 text-center text-sm font-semibold px-4 py-2 rounded-lg border border-brand-orange/40 text-brand-orange" onClick={() => setOpen(false)}>Admin</Link>
            <Link to="/signup" className="flex-1 text-center text-sm font-semibold px-4 py-2 rounded-lg bg-brand-black text-white" onClick={() => setOpen(false)}>{t("nav_signup")}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
