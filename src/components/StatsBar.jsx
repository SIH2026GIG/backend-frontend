import { ClipboardCheck, UserCheck, Building2, Smile } from "lucide-react";

const stats = [
  { icon: ClipboardCheck, value: "25K+", label: "Services Completed" },
  { icon: UserCheck, value: "10K+", label: "Verified Workers" },
  { icon: Building2, value: "500+", label: "Cooperative Societies" },
  { icon: Smile, value: "1L+", label: "Happy Customers" },
];

export default function StatsBar() {
  return (
    <section className="bg-brand-black">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon size={26} className="text-brand-orange shrink-0" strokeWidth={1.75} />
            <div className="leading-tight">
              <p className="font-display font-bold text-white text-lg">{value}</p>
              <p className="text-xs text-white/60">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
