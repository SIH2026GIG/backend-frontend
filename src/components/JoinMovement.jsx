import { HardHat, Home as HomeIcon, ArrowRight } from "lucide-react";

export default function JoinMovement() {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6">
      <h3 className="font-display font-bold text-lg text-brand-black mb-5">Join the Movement</h3>

      <div className="space-y-3">
        <div className="rounded-xl bg-brand-orange/10 p-4 flex items-start gap-3">
          <HardHat size={22} className="text-brand-orange shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-brand-black">For Workers</p>
            <p className="text-xs text-brand-gray mt-0.5 mb-3">Register, get verified and grow with us.</p>
            <button className="inline-flex items-center gap-1.5 text-xs font-semibold bg-brand-orange text-white px-3.5 py-2 rounded-lg hover:bg-brand-orange-dark transition-colors">
              Register Now <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-neutral-100 p-4 flex items-start gap-3">
          <HomeIcon size={22} className="text-brand-black shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-brand-black">For Customers</p>
            <p className="text-xs text-brand-gray mt-0.5 mb-3">Book trusted services with confidence.</p>
            <button className="inline-flex items-center gap-1.5 text-xs font-semibold bg-brand-black text-white px-3.5 py-2 rounded-lg hover:bg-black transition-colors">
              Book a Service <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
