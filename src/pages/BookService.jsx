import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Calendar, Clock, MapPin, CreditCard, Wallet, Banknote,
  ArrowLeft, ArrowRight, ShieldCheck, Phone, Star, CheckCircle2, Circle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookingStepper from "../components/BookingStepper";
import { services } from "../data/services";
import { getRandomWorker } from "../data/workers";
import { api, getCurrentUser } from "../lib/api";

const timeSlots = ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM", "7:00 PM"];
const paymentOptions = [
  { id: "upi", label: "UPI", icon: Wallet },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "cash", label: "Cash on Service", icon: Banknote },
];

export default function BookService() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = services.find((s) => s.id === serviceId);

  const [step, setStep] = useState(1);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [payment, setPayment] = useState("upi");
  const [error, setError] = useState("");
  const [worker, setWorker] = useState(null);

  if (!service) {
    return (
      <div className="min-h-screen bg-brand-bg flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center px-5 py-24">
          <h1 className="font-display font-bold text-2xl text-brand-black">Service not found</h1>
          <Link to="/services" className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-brand-orange hover:underline">
            <ArrowLeft size={16} /> Back to Services
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const Icon = service.icon;

  const goNext = async () => {
    setError("");
    if (step === 1 && (!date || !time)) {
      setError("Please select a date and time.");
      return;
    }
    if (step === 2 && !address.trim()) {
      setError("Please enter your service address.");
      return;
    }
    if (step === 3) {
      try {
        const user = getCurrentUser();
        const booking = await api("/bookings", {
          method: "POST",
          body: JSON.stringify({
            serviceId: service.id,
            serviceName: service.name,
            amount: service.price,
            date,
            time,
            address,
            notes,
            payment,
            customerId: user?.id,
            customer: user?.name,
          }),
        });
        setWorker({
          name: booking.workerName,
          rating: booking.workerRating || 4.8,
          reviews: booking.workerReviews || 0,
          phone: booking.workerPhone || "+91 90000 00000",
        });
        setStep(4);
      } catch (err) {
        setWorker(getRandomWorker());
        setError(err.message);
      }
      return;
    }
    setStep((s) => Math.min(s + 1, 4));
  };

  const goBack = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 1));
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      <Navbar />

      <div className="max-w-3xl mx-auto w-full px-5 lg:px-8 py-10 flex-1">
        {step < 4 && (
          <button
            onClick={() => (step === 1 ? navigate("/services") : goBack())}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-gray hover:text-brand-black mb-6"
          >
            <ArrowLeft size={16} /> Back
          </button>
        )}

        {/* Service summary header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-orange/15 flex items-center justify-center shrink-0">
            <Icon size={22} className="text-brand-orange" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-brand-black">{service.name}</h1>
            <p className="text-sm text-brand-gray">{service.desc}</p>
          </div>
        </div>

        <div className="mb-8">
          <BookingStepper current={step} />
        </div>

        <div className="bg-white rounded-2xl border border-black/10 p-6 sm:p-8">
          {step === 1 && (
            <StepSchedule date={date} setDate={setDate} time={time} setTime={setTime} />
          )}
          {step === 2 && (
            <StepAddress address={address} setAddress={setAddress} notes={notes} setNotes={setNotes} />
          )}
          {step === 3 && (
            <StepPayment
              service={service}
              date={date}
              time={time}
              address={address}
              payment={payment}
              setPayment={setPayment}
            />
          )}
          {step === 4 && worker && (
            <StepConfirmation service={service} date={date} time={time} address={address} worker={worker} />
          )}

          {error && <p className="text-sm text-red-600 mt-4">{error}</p>}

          {step < 4 && (
            <button
              onClick={goNext}
              className="w-full mt-6 inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              {step === 3 ? "Confirm & Book" : "Continue"} <ArrowRight size={17} />
            </button>
          )}

          {step === 4 && (
            <div className="flex gap-3 mt-6">
              <Link
                to="/services"
                className="flex-1 inline-flex items-center justify-center gap-2 border border-black/15 hover:border-black/30 text-brand-black font-semibold py-3.5 rounded-xl transition-colors"
              >
                Book Another
              </Link>
              <Link
                to="/dashboard/bookings"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-black hover:bg-black text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                View My Bookings
              </Link>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

function StepSchedule({ date, setDate, time, setTime }) {
  const today = new Date().toISOString().split("T")[0];
  return (
    <div>
      <h2 className="font-display font-semibold text-lg text-brand-black mb-5">When do you need this service?</h2>

      <label className="text-sm font-medium text-brand-ink mb-1.5 block">Date</label>
      <div className="relative mb-5">
        <Calendar size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray pointer-events-none" />
        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
        />
      </div>

      <label className="text-sm font-medium text-brand-ink mb-1.5 block">Time slot</label>
      <div className="grid grid-cols-3 gap-2">
        {timeSlots.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => setTime(slot)}
            className={`flex items-center justify-center gap-1.5 text-sm font-medium py-2.5 rounded-lg border transition-colors ${
              time === slot
                ? "bg-brand-orange text-white border-brand-orange"
                : "bg-white text-brand-ink border-black/10 hover:border-brand-orange"
            }`}
          >
            <Clock size={13} /> {slot}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepAddress({ address, setAddress, notes, setNotes }) {
  return (
    <div>
      <h2 className="font-display font-semibold text-lg text-brand-black mb-5">Where should the worker come?</h2>

      <label className="text-sm font-medium text-brand-ink mb-1.5 block">Service address</label>
      <div className="relative mb-5">
        <MapPin size={17} className="absolute left-3.5 top-3.5 text-brand-gray" />
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="House/Flat No., Street, Area, City, PIN code"
          rows={3}
          className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
        />
      </div>

      <label className="text-sm font-medium text-brand-ink mb-1.5 block">Additional notes (optional)</label>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Any specific instructions for the worker..."
        rows={2}
        className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
      />
    </div>
  );
}

function StepPayment({ service, date, time, address, payment, setPayment }) {
  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "";

  return (
    <div>
      <h2 className="font-display font-semibold text-lg text-brand-black mb-5">Review & Payment</h2>

      <div className="rounded-xl bg-neutral-50 border border-black/5 p-4 mb-5 space-y-2.5 text-sm">
        <Row label="Service" value={service.name} />
        <Row label="Date" value={formattedDate || "—"} />
        <Row label="Time" value={time || "—"} />
        <Row label="Address" value={address || "—"} />
        <Row label="Estimated Price" value={service.price} bold />
      </div>

      <label className="text-sm font-medium text-brand-ink mb-2 block">Payment method</label>
      <div className="grid grid-cols-3 gap-2 mb-2">
        {paymentOptions.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setPayment(id)}
            className={`flex flex-col items-center gap-1.5 py-3.5 rounded-xl border transition-colors ${
              payment === id
                ? "bg-brand-orange/10 border-brand-orange text-brand-black"
                : "bg-white border-black/10 text-brand-gray hover:border-brand-orange"
            }`}
          >
            <Icon size={18} className={payment === id ? "text-brand-orange" : ""} />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>

      <p className="text-xs text-brand-gray flex items-center gap-1.5 mt-3">
        <ShieldCheck size={14} className="text-brand-orange" /> Secure cooperative-backed payments & fair wages guaranteed.
      </p>
    </div>
  );
}

function Row({ label, value, bold }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-brand-gray">{label}</span>
      <span className={bold ? "font-semibold text-brand-black" : "text-brand-ink"}>{value}</span>
    </div>
  );
}

function StepConfirmation({ service, date, time, address, worker }) {
  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "";

  const statusSteps = ["Booking Confirmed", "Worker Assigned", "Worker On the Way", "Service Started", "Completed"];

  return (
    <div>
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-3">
          <CheckCircle2 size={28} className="text-green-600" />
        </div>
        <h2 className="font-display font-bold text-xl text-brand-black">Booking Confirmed!</h2>
        <p className="text-sm text-brand-gray mt-1">A worker has been assigned to your service.</p>
      </div>

      <div className="rounded-xl bg-neutral-50 border border-black/5 p-4 mb-4 space-y-2.5 text-sm">
        <Row label="Service" value={service.name} />
        <Row label="Date" value={formattedDate} />
        <Row label="Time" value={time} />
        <Row label="Address" value={address} />
        <Row label="Amount" value={service.price} bold />
      </div>

      <div className="rounded-xl border border-black/10 p-4 mb-4 flex items-center justify-between">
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
        <a
          href={`tel:${worker.phone}`}
          className="w-9 h-9 rounded-full bg-brand-orange/15 flex items-center justify-center text-brand-orange"
        >
          <Phone size={16} />
        </a>
      </div>

      <div className="space-y-2.5">
        {statusSteps.map((s, i) => (
          <div key={s} className="flex items-center gap-2.5">
            {i < 2 ? (
              <CheckCircle2 size={17} className="text-green-600 shrink-0" />
            ) : (
              <Circle size={17} className="text-neutral-300 shrink-0" />
            )}
            <span className={`text-sm ${i < 2 ? "text-brand-ink" : "text-brand-gray"}`}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
