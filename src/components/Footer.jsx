import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-brand-black py-6">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex flex-col items-center gap-2 text-center">
        <p className="text-xs text-white/60 tracking-wide">
          "{t("footer_tagline")}" &nbsp;|&nbsp; AASRA CONNECT
        </p>
        <Link to="/admin-login" className="text-xs text-white/40 hover:text-white/70 transition-colors">
          {t("footer_admin")}
        </Link>
      </div>
    </footer>
  );
}
