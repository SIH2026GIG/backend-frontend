export default function Logo({ withTagline = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-lg bg-brand-black flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-brand-orange">
          <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 10v9a1 1 0 0 0 1 1H10v-4a2 2 0 1 1 4 0v4h3.5a1 1 0 0 0 1-1v-9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12.5" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div className="leading-none">
        <span className="font-display font-bold text-lg tracking-tight text-brand-black">
          AASRA <span className="text-brand-orange">CONNECT</span>
        </span>
        {withTagline && (
          <p className="text-[11px] text-brand-gray mt-0.5">Skilled Hands. Stronger Communities.</p>
        )}
      </div>
    </div>
  );
}
