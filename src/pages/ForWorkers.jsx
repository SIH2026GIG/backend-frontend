import { Link } from "react-router-dom";
import {
  ShieldCheck, HeartPulse, Banknote, Umbrella, FileCheck2, PhoneCall,
  ArrowRight, CheckCircle2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const benefits = [
  {
    icon: HeartPulse,
    title: "Health & Accident Insurance",
    desc: "Every verified worker is covered under a group health and accident insurance policy funded by the cooperative federation.",
  },
  {
    icon: Banknote,
    title: "Fair Wage Guarantee",
    desc: "Minimum service rates are set by your cooperative society — no undercutting, no unpaid work.",
  },
  {
    icon: Umbrella,
    title: "Income Protection",
    desc: "A welfare fund provides partial income support during illness or injury that prevents you from working.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Dispute Support",
    desc: "24/7 support line for on-site safety concerns and a fair dispute resolution process with customers.",
  },
];

const claimSteps = [
  "Report the incident to your cooperative society within 48 hours.",
  "Submit basic details and any supporting documents (medical report, photos, etc.) through your cooperative.",
  "Your federation reviews and verifies the claim with AASRA CONNECT's welfare fund.",
  "Approved claims are settled directly to your registered bank account, typically within 7–10 working days.",
];

export default function ForWorkers() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />

      {/* Hero */}
      <section className="bg-brand-black py-14">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full mb-4">
            <ShieldCheck size={13} /> Worker Welfare & Insurance
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white max-w-2xl mx-auto">
            Your safety and wellbeing are part of the cooperative promise.
          </h1>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            AASRA CONNECT is built on cooperative principles — every worker on the platform is protected, not just placed.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-6 py-3.5 rounded-xl mt-7 transition-colors"
          >
            Register as a Worker <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="max-w-5xl mx-auto px-5 lg:px-8 py-14">
        <h2 className="font-display font-bold text-2xl text-brand-black text-center mb-8">What you get as a cooperative worker</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {benefits.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl border border-black/10 p-6">
              <div className="w-11 h-11 rounded-xl bg-brand-orange/15 flex items-center justify-center mb-4">
                <Icon size={20} className="text-brand-orange" />
              </div>
              <h3 className="font-display font-semibold text-brand-black">{title}</h3>
              <p className="text-sm text-brand-gray mt-1.5">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Claim process */}
      <section className="bg-white border-y border-black/5 py-14">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <h2 className="font-display font-bold text-2xl text-brand-black text-center mb-2">How to file an insurance claim</h2>
          <p className="text-sm text-brand-gray text-center mb-8">Simple, cooperative-supported process — no paperwork maze.</p>

          <div className="space-y-4">
            {claimSteps.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-black text-white flex items-center justify-center text-sm font-semibold shrink-0">
                  {i + 1}
                </div>
                <p className="text-sm text-brand-ink pt-1">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3 bg-neutral-50 rounded-xl p-4">
            <PhoneCall size={20} className="text-brand-orange shrink-0" />
            <p className="text-sm text-brand-ink">
              Need help with a claim? Contact your cooperative federation's support desk, listed in your worker profile.
            </p>
          </div>
        </div>
      </section>

      {/* Why cooperative-owned matters */}
      <section className="max-w-3xl mx-auto px-5 lg:px-8 py-14 text-center">
        <h2 className="font-display font-bold text-2xl text-brand-black mb-6">Why cooperative-owned matters</h2>
        <div className="grid sm:grid-cols-3 gap-5 text-left">
          <PointCard text="No commission cuts by private middlemen — your cooperative sets fair terms." />
          <PointCard text="Decisions on wages, welfare, and rules are made collectively by your society." />
          <PointCard text="Long-term security through a federation designed to protect its own workers." />
        </div>
      </section>

      <Footer />
    </div>
  );
}

function PointCard({ text }) {
  return (
    <div className="flex items-start gap-2.5 bg-white rounded-xl border border-black/10 p-4">
      <CheckCircle2 size={18} className="text-brand-orange shrink-0 mt-0.5" />
      <p className="text-sm text-brand-ink">{text}</p>
    </div>
  );
}
