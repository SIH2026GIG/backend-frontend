import { Link } from "react-router-dom";
import { ArrowLeft, Construction } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ComingSoon({ title }) {
  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center text-center px-5 py-24">
        <div className="w-14 h-14 rounded-full bg-brand-orange/15 flex items-center justify-center mb-4">
          <Construction size={24} className="text-brand-orange" />
        </div>
        <h1 className="font-display font-bold text-2xl text-brand-black">{title}</h1>
        <p className="text-brand-gray mt-2 max-w-sm">This page is under construction — we're building it next.</p>
        <Link to="/" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-brand-orange hover:underline">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
      <Footer />
    </div>
  );
}
