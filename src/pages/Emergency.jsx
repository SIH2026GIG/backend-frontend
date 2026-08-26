import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertTriangle, MapPin, Phone, Zap, Wrench, Sparkles, HeartHandshake,
  ShieldQuestion, ArrowRight, Loader2, CheckCircle2, Star,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getRandomWorker } from "../data/workers";

const urgentTypes = [
  { id: "electrician", label: "Electrical Emergency", icon: Zap },
  { id: "plumber", label: "Plumbing Emergency", icon: Wrench },
  { id: "cleaning", label: "Urgent Cleaning", icon: Sparkles },
  { id: "caregiver", label: "Urgent Caregiving", icon: HeartHandshake },
  { id: "other", label: "Other Emergency", icon: ShieldQuestion },
];

export default function Emergency() {
  const navigate = useNavigate();
  const [type, setType] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("form"); // form | dispatching | assigned
  const [worker, setWorker] = useState(null);
  const [eta, setEta] = useState(8);

  useEffect(() => {
    if (status !== "assigned") return;
    if (eta <= 0) return;
    const timer = setInterval(() => setEta((e) => Math.max(0, e - 1)), 1000);
    return () => clearInterval(timer);
  }, [status, eta]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!type || !address.trim() || !phone.trim()) {
      setError("Please fill in all fields so we can dispatch help immediately.");
      return;
    }

    setStatus("dispatching");
    setTimeout(() => {
      setWorker(getRandomWorker());
      setStatus("assigned");
    }, 2200);
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      <Navbar />

      <div className="max-w-lg mx-auto w-full px-5 lg:px-8 py-10 flex-1">
        {status === "form" && (
          <>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center">
                <AlertTriangle size={22} className="text-red-600" />
              </div>
              <div>
                <h1 className="font-display font-bold text-2xl text-brand-black">Emergency Service</h1>
                <p className="text-sm text-brand-gray">On-demand help, dispatched immediately.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-black/10 p-6 mt-6">
              <label className="text-sm font-medium text-brand-ink mb-2 block">What's the emergency?</label>
              <div className="grid grid-cols-2 gap-2 mb-5">
                {urgentTypes.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setType(id)}
                    className={`flex flex-col items-center gap-1.5 py-4 rounded-xl border text-center transition-colors ${
                      type === id
                        ? "bg-red-50 border-red-300 text-red-700"
                        : "bg-white border-black/10 text-brand-gray hover:border-red-200"
                    }`}
                  >
                    <Icon size={19} className={type === id ? "text-red-600" : ""} />
                    <span className="text-xs font-medium">{label}</span>
                  </button>
                ))}
              </div>

              <label className="text-sm font-medium text-brand-ink mb-1.5 block">Your location</label>
              <div className="relative mb-4">
                <MapPin size={17} className="absolute left-3.5 top-3.5 text-brand-gray" />
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No., Street, Area, City"
                  rows={2}
                  className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent resize-none"
                />
              </div>

              <label className="text-sm font-medium text-brand-ink mb-1.5 block">Contact number</label>
              <div className="relative mb-2">
                <Phone size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
                />
              </div>

              {error && <p className="text-sm text-red-600 mt-2">{error}</p>}

              <button
                type="submit"
                className="w-full mt-5 inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                Request Immediate Help <ArrowRight size={17} />
              </button>
              <p className="text-xs text-brand-gray text-center mt-3">
                For life-threatening emergencies, please call your local emergency services first.
              </p>
            </form>
          </>
        )}

        {status === "dispatching" && (
          <div className="flex flex-col items-center text-center py-24">
            <Loader2 size={40} className="text-red-600 animate-spin mb-5" />
            <h2 className="font-display font-bold text-xl text-brand-black">Finding the nearest worker...</h2>
            <p className="text-sm text-brand-gray mt-2">This usually takes a few seconds.</p>
          </div>
        )}

        {status === "assigned" && worker && (
          <div className="bg-white rounded-2xl border border-black/10 p-6 mt-6">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-3">
                <CheckCircle2 size={28} className="text-green-600" />
              </div>
              <h2 className="font-display font-bold text-xl text-brand-black">Help is on the way!</h2>
              <p className="text-sm text-brand-gray mt-1">
                Estimated arrival: <span className="font-semibold text-brand-black">{eta > 0 ? `${eta} mins` : "Arriving now"}</span>
              </p>
            </div>

            <div className="rounded-xl border border-black/10 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-brand-black text-white flex items-center justify-center font-semibold">
                  {worker.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-black">{worker.name}</p>
                  <p className="text-xs text-brand-gray flex items-center gap-1">
                    <Star size={12} className="text-brand-orange fill-brand-orange" /> {worker.rating} ({worker.reviews} reviews)
                  </p>
                </div>
              </div>
              <a href={`tel:${worker.phone}`} className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center text-red-600">
                <Phone size={16} />
              </a>
            </div>

            <Link
              to="/dashboard/bookings"
              className="w-full mt-6 inline-flex items-center justify-center gap-2 bg-brand-black hover:bg-black text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              View in My Bookings
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
