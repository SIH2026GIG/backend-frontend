import { Link } from "react-router-dom";
import { ShieldCheck, Handshake, HeartHandshake } from "lucide-react";
import Logo from "./Logo";

const points = [
  { icon: ShieldCheck, text: "Verified & background-checked workers" },
  { icon: Handshake, text: "Fair wages, cooperative-owned platform" },
  { icon: HeartHandshake, text: "Worker welfare & insurance built in" },
];

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-brand-bg">
      {/* Branding side */}
      <div className="hidden lg:flex flex-col justify-between bg-brand-black p-10 xl:p-14 text-white">
        <Link to="/">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-brand-orange">
                <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5.5 10v9a1 1 0 0 0 1 1H10v-4a2 2 0 1 1 4 0v4h3.5a1 1 0 0 0 1-1v-9" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="12.5" r="1.4" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              AASRA <span className="text-brand-orange">CONNECT</span>
            </span>
          </div>
        </Link>

        <div>
          <h2 className="font-display font-bold text-3xl xl:text-4xl leading-tight">
            Skilled Hands. <br /> Stronger Communities.
          </h2>
          <p className="text-white/60 mt-4 max-w-sm">
            Join a cooperative-owned marketplace connecting verified workers with households that need them.
          </p>

          <div className="mt-8 space-y-4">
            {points.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-brand-orange" />
                </div>
                <p className="text-sm text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-white/40">
          "Together We Build Better Communities" — AASRA CONNECT
        </p>
      </div>

      {/* Form side */}
      <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-14 xl:px-20 py-12">
        <div className="lg:hidden mb-8">
          <Link to="/">
            <Logo withTagline />
          </Link>
        </div>
        <div className="w-full max-w-sm mx-auto lg:mx-0">{children}</div>
      </div>
    </div>
  );
}
