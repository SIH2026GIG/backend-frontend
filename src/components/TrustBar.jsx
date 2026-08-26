import { Handshake, ShieldCheck, Users, HeartHandshake, Leaf } from "lucide-react";

const items = [
  { icon: Handshake, label: "Fair Wages" },
  { icon: ShieldCheck, label: "Verified Workers" },
  { icon: Users, label: "Cooperative Owned" },
  { icon: HeartHandshake, label: "Worker Welfare & Insurance" },
  { icon: Leaf, label: "Trusted Services" },
];

export default function TrustBar() {
  return (
    <div className="hidden lg:flex items-center gap-6 border-l border-black/10 pl-6 ml-6">
      {items.map(({ icon: Icon, label }) => (
        <div key={label} className="flex flex-col items-center gap-1 w-20 text-center">
          <Icon size={20} strokeWidth={1.75} className="text-brand-black" />
          <span className="text-[11px] leading-tight text-brand-gray">{label}</span>
        </div>
      ))}
    </div>
  );
}
