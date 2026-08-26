import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import EmergencyFAB from "../components/EmergencyFAB";
import { services, categories } from "../data/services";
import { useLanguage } from "../context/LanguageContext";

export default function Services() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const { t, tCategory } = useLanguage();

  useEffect(() => {
    const serviceId = searchParams.get("service");
    if (serviceId) {
      const match = services.find((s) => s.id === serviceId);
      if (match) setQuery(match.name);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchesQuery = s.name.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = activeCategory === "All" || s.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [query, activeCategory]);

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />

      <section className="bg-brand-black py-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
            {t("services_title")}
          </h1>
          <p className="text-white/60 mt-2 max-w-xl">
            {t("services_subtitle")}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search_placeholder")}
                className="w-full bg-white rounded-xl pl-11 pr-4 py-3.5 text-sm text-brand-ink placeholder:text-brand-gray outline-none focus:ring-2 focus:ring-brand-orange"
              />
            </div>
            <button className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white text-sm font-semibold px-5 py-3.5 rounded-xl transition-colors">
              <SlidersHorizontal size={16} /> {t("filters")}
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
                activeCategory === cat
                  ? "bg-brand-orange text-white border-brand-orange"
                  : "bg-white text-brand-ink border-black/10 hover:border-brand-orange"
              }`}
            >
              {tCategory(cat)}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-brand-gray">{t("no_results")}</p>
          </div>
        )}
      </section>

      <Footer />
      <EmergencyFAB />
    </div>
  );
}
