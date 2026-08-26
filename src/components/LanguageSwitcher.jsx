import { useState } from "react";
import { Languages, Check } from "lucide-react";
import { languages, useLanguage } from "../context/LanguageContext";

export default function LanguageSwitcher({ variant = "light" }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);

  const isDark = variant === "dark";

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
          isDark ? "text-white/70 hover:bg-white/10" : "text-brand-ink/80 hover:bg-neutral-100"
        }`}
      >
        <Languages size={16} />
        {languages.find((l) => l.code === lang)?.label}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 bg-white rounded-xl border border-black/10 shadow-lg py-1.5 w-36 z-20">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className="w-full flex items-center justify-between px-3.5 py-2 text-sm text-brand-ink hover:bg-neutral-50"
              >
                {l.label}
                {lang === l.code && <Check size={14} className="text-brand-orange" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
