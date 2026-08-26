import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "../data/services";
import { useLanguage } from "../context/LanguageContext";

export default function PopularServices() {
  const popular = services.slice(0, 8);
  const { t } = useLanguage();

  return (
    <section id="services" className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-bold text-2xl text-brand-black">{t("popular_services")}</h2>
        <Link
          to="/services"
          className="text-sm font-semibold text-brand-orange inline-flex items-center gap-1 hover:gap-2 transition-all"
        >
          {t("view_all")} <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {popular.map(({ id, icon: Icon, name }) => (
          <Link
            key={id}
            to={`/services?service=${id}`}
            className="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white py-6 px-2 hover:border-brand-orange hover:shadow-md transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-neutral-100 group-hover:bg-brand-orange/15 flex items-center justify-center transition-colors">
              <Icon size={20} className="text-brand-black group-hover:text-brand-orange transition-colors" />
            </div>
            <span className="text-xs font-medium text-brand-ink text-center">{name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
