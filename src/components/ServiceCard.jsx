import { Link } from "react-router-dom";
import { Star, Users, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function ServiceCard({ service }) {
  const { id, icon: Icon, name, desc, category, price, workers, rating } = service;
  const { t, tCategory } = useLanguage();

  return (
    <div className="group rounded-2xl border border-black/10 bg-white p-5 hover:border-brand-orange hover:shadow-md transition-all flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-neutral-100 group-hover:bg-brand-orange/15 flex items-center justify-center transition-colors">
          <Icon size={22} className="text-brand-black group-hover:text-brand-orange transition-colors" />
        </div>
        <span className="text-[11px] font-medium text-brand-gray bg-neutral-100 rounded-full px-2.5 py-1">
          {tCategory(category)}
        </span>
      </div>

      <h3 className="font-display font-semibold text-brand-black text-base">{name}</h3>
      <p className="text-sm text-brand-gray mt-1 flex-1">{desc}</p>

      <div className="flex items-center gap-4 mt-4 text-xs text-brand-gray">
        <span className="flex items-center gap-1">
          <Star size={13} className="text-brand-orange fill-brand-orange" /> {rating}
        </span>
        <span className="flex items-center gap-1">
          <Users size={13} /> {workers} {t("workers_suffix")}
        </span>
      </div>

      <div className="flex items-center justify-between mt-5 pt-4 border-t border-black/5">
        <span className="text-sm font-semibold text-brand-black">{price}</span>
        <Link
          to={`/book/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-brand-black hover:bg-brand-orange px-4 py-2 rounded-lg transition-colors"
        >
          {t("book_now")} <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
