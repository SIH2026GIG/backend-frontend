import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.08] text-brand-black">
            {t("hero_title_1")}
            <br />
            {t("hero_title_2")}
            <br />
            <span className="relative inline-block">
              {t("hero_title_3")}
              <span className="absolute left-0 -bottom-1 w-24 h-1 bg-brand-orange rounded-full" />
            </span>
          </h1>

          <p className="mt-6 text-brand-gray text-base sm:text-lg max-w-md">
            {t("hero_subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
            >
              {t("hero_cta_book")} <ArrowRight size={18} />
            </Link>
            <Link
              to="/for-workers"
              className="inline-flex items-center gap-2 border border-black/15 hover:border-black/30 font-semibold px-6 py-3.5 rounded-xl transition-colors"
            >
              {t("hero_cta_worker")}
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-neutral-100 to-neutral-200 border border-black/5 flex items-center justify-center overflow-hidden">
            <WorkerIllustration />
          </div>

          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 bg-white rounded-2xl shadow-lg shadow-black/10 border border-black/5 px-5 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-orange/15 flex items-center justify-center">
              <ShieldCheck size={18} className="text-brand-orange" />
            </div>
            <div className="leading-tight">
              <p className="font-display font-bold text-brand-black">10,000+</p>
              <p className="text-xs text-brand-gray">Verified Cooperative Workers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkerIllustration() {
  return (
    <svg viewBox="0 0 320 240" className="w-4/5 h-4/5" fill="none">
      <circle cx="160" cy="90" r="34" fill="#171717" opacity="0.9" />
      <rect x="120" y="130" width="80" height="80" rx="18" fill="#F5A623" />
      <rect x="95" y="140" width="26" height="60" rx="13" fill="#171717" opacity="0.85" />
      <rect x="199" y="140" width="26" height="60" rx="13" fill="#171717" opacity="0.85" />
      <circle cx="160" cy="82" r="10" fill="#F5A623" opacity="0.4" />
    </svg>
  );
}
