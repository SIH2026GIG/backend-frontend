import { Check } from "lucide-react";

const steps = ["Schedule", "Address", "Payment", "Confirmed"];

export default function BookingStepper({ current }) {
  return (
    <div className="flex items-center">
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const isDone = stepNum < current;
        const isActive = stepNum === current;

        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                  isDone
                    ? "bg-brand-orange text-white"
                    : isActive
                    ? "bg-brand-black text-white"
                    : "bg-neutral-200 text-brand-gray"
                }`}
              >
                {isDone ? <Check size={15} /> : stepNum}
              </div>
              <span className={`text-[11px] font-medium ${isActive ? "text-brand-black" : "text-brand-gray"}`}>
                {label}
              </span>
            </div>
            {stepNum !== steps.length && (
              <div className={`h-0.5 flex-1 mx-2 mb-4 rounded-full ${isDone ? "bg-brand-orange" : "bg-neutral-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
