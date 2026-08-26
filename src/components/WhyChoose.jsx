import { ShieldCheck, Handshake, HeartHandshake, Languages } from "lucide-react";

const points = [
  { icon: ShieldCheck, title: "Verified Workers & Skill Profiling" },
  { icon: Handshake, title: "Transparent Pricing" },
  { icon: HeartHandshake, title: "Worker Welfare & Insurance" },
  { icon: Languages, title: "Multilingual Support" },
];

export default function WhyChoose() {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6">
      <h3 className="font-display font-bold text-lg text-brand-black mb-5">Why Choose AASRA CONNECT?</h3>
      <div className="grid grid-cols-2 gap-5">
        {points.map(({ icon: Icon, title }) => (
          <div key={title} className="flex flex-col items-center text-center gap-2">
            <div className="w-11 h-11 rounded-full bg-neutral-100 flex items-center justify-center">
              <Icon size={19} className="text-brand-black" strokeWidth={1.75} />
            </div>
            <p className="text-xs text-brand-ink leading-snug">{title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
