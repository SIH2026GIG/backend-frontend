import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, MapPin, Building2, Upload, FileCheck2, ArrowLeft, ArrowRight,
  CheckCircle2, Clock, ShieldCheck, X,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Stepper from "../components/Stepper";
import { skillOptions, experienceLevels } from "../data/skills";
import { api } from "../lib/api";

const steps = ["Details", "Skills", "Documents", "Submitted"];

export default function WorkerOnboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    address: "",
    cooperative: "",
  });
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [experience, setExperience] = useState("");
  const [idFile, setIdFile] = useState(null);
  const [certFile, setCertFile] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const toggleSkill = (id) => {
    setSelectedSkills((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const goNext = async () => {
    setError("");
    if (step === 1 && (!form.fullName || !form.address)) {
      setError("Please fill in your name and address.");
      return;
    }
    if (step === 2 && (selectedSkills.length === 0 || !experience)) {
      setError("Please select at least one skill and your experience level.");
      return;
    }
    if (step === 3 && (!idFile || !certFile)) {
      setError("Please upload both your ID proof and skill certificate.");
      return;
    }
    if (step === 3) {
      try {
        await api("/worker-applications", {
          method: "POST",
          body: JSON.stringify({
            ...form,
            skills: selectedSkills.map((skillId) => skillOptions.find((skill) => skill.id === skillId)?.name || skillId),
            experience,
            documents: {
              idProof: idFile?.name,
              certificate: certFile?.name,
            },
          }),
        });
      } catch (err) {
        setError(err.message);
        return;
      }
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

      <div className="max-w-2xl mx-auto w-full px-5 lg:px-8 py-10 flex-1">
        {step < 4 && (
          <button
            onClick={() => (step === 1 ? navigate("/signup") : goBack())}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-gray hover:text-brand-black mb-6"
          >
            <ArrowLeft size={16} /> Back
          </button>
        )}

        <div className="mb-8">
          <h1 className="font-display font-bold text-2xl text-brand-black">Worker Verification</h1>
          <p className="text-sm text-brand-gray mt-1">
            Complete your profile to start receiving service requests.
          </p>
        </div>

        <div className="mb-8">
          <Stepper steps={steps} current={step} />
        </div>

        <div className="bg-white rounded-2xl border border-black/10 p-6 sm:p-8">
          {step === 1 && <StepDetails form={form} handleChange={handleChange} />}
          {step === 2 && (
            <StepSkills
              selectedSkills={selectedSkills}
              toggleSkill={toggleSkill}
              experience={experience}
              setExperience={setExperience}
            />
          )}
          {step === 3 && (
            <StepDocuments idFile={idFile} setIdFile={setIdFile} certFile={certFile} setCertFile={setCertFile} />
          )}
          {step === 4 && <StepSubmitted name={form.fullName} skills={selectedSkills} />}

          {error && <p className="text-sm text-red-600 mt-4">{error}</p>}

          {step < 4 && (
            <button
              onClick={goNext}
              className="w-full mt-6 inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              {step === 3 ? "Submit for Verification" : "Continue"} <ArrowRight size={17} />
            </button>
          )}

          {step === 4 && (
            <Link
              to="/"
              className="w-full mt-6 inline-flex items-center justify-center gap-2 bg-brand-black hover:bg-black text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              Back to Home
            </Link>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

function StepDetails({ form, handleChange }) {
  return (
    <div>
      <h2 className="font-display font-semibold text-lg text-brand-black mb-5">Your details</h2>

      <label className="text-sm font-medium text-brand-ink mb-1.5 block">Full name</label>
      <div className="relative mb-5">
        <User size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray" />
        <input
          type="text"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="As per your ID proof"
          className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
        />
      </div>

      <label className="text-sm font-medium text-brand-ink mb-1.5 block">Home address</label>
      <div className="relative mb-5">
        <MapPin size={17} className="absolute left-3.5 top-3.5 text-brand-gray" />
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="House/Flat No., Street, Area, City, PIN code"
          rows={3}
          className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
        />
      </div>

      <label className="text-sm font-medium text-brand-ink mb-1.5 block">Cooperative society (optional)</label>
      <div className="relative">
        <Building2 size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray" />
        <input
          type="text"
          name="cooperative"
          value={form.cooperative}
          onChange={handleChange}
          placeholder="Name of your labour cooperative society, if any"
          className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
        />
      </div>
    </div>
  );
}

function StepSkills({ selectedSkills, toggleSkill, experience, setExperience }) {
  return (
    <div>
      <h2 className="font-display font-semibold text-lg text-brand-black mb-1">Your skills</h2>
      <p className="text-sm text-brand-gray mb-5">Select all services you're trained to provide.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6">
        {skillOptions.map(({ id, name, icon: Icon }) => {
          const active = selectedSkills.includes(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggleSkill(id)}
              className={`flex flex-col items-center gap-1.5 py-4 rounded-xl border transition-colors ${
                active
                  ? "bg-brand-orange/10 border-brand-orange text-brand-black"
                  : "bg-white border-black/10 text-brand-gray hover:border-brand-orange"
              }`}
            >
              <Icon size={19} className={active ? "text-brand-orange" : ""} />
              <span className="text-xs font-medium text-center">{name}</span>
            </button>
          );
        })}
      </div>

      <label className="text-sm font-medium text-brand-ink mb-2 block">Years of experience</label>
      <div className="grid grid-cols-2 gap-2">
        {experienceLevels.map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setExperience(level)}
            className={`text-sm font-medium py-2.5 rounded-lg border transition-colors ${
              experience === level
                ? "bg-brand-orange text-white border-brand-orange"
                : "bg-white text-brand-ink border-black/10 hover:border-brand-orange"
            }`}
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepDocuments({ idFile, setIdFile, certFile, setCertFile }) {
  return (
    <div>
      <h2 className="font-display font-semibold text-lg text-brand-black mb-1">Verification documents</h2>
      <p className="text-sm text-brand-gray mb-5">
        Required for identity and skill verification by your cooperative federation.
      </p>

      <FileUpload
        label="Government ID proof"
        hint="Aadhaar, Voter ID, or PAN card"
        file={idFile}
        setFile={setIdFile}
      />
      <FileUpload
        label="Skill certificate"
        hint="ITI certificate, trade license, or prior work proof"
        file={certFile}
        setFile={setCertFile}
      />

      <p className="text-xs text-brand-gray flex items-center gap-1.5 mt-4">
        <ShieldCheck size={14} className="text-brand-orange" /> Your documents are securely stored and only used for verification.
      </p>
    </div>
  );
}

function FileUpload({ label, hint, file, setFile }) {
  return (
    <div className="mb-4">
      <label className="text-sm font-medium text-brand-ink mb-1.5 block">{label}</label>
      {!file ? (
        <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-black/15 hover:border-brand-orange rounded-xl py-6 cursor-pointer transition-colors">
          <Upload size={20} className="text-brand-gray" />
          <span className="text-xs text-brand-gray text-center px-4">{hint} — click to upload (PDF, JPG, PNG)</span>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>
      ) : (
        <div className="flex items-center justify-between border border-black/10 rounded-xl px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileCheck2 size={18} className="text-green-600 shrink-0" />
            <span className="text-sm text-brand-ink truncate">{file.name}</span>
          </div>
          <button type="button" onClick={() => setFile(null)} className="text-brand-gray hover:text-brand-black shrink-0">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

function StepSubmitted({ name, skills }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-full bg-brand-orange/15 flex items-center justify-center mb-4">
        <Clock size={26} className="text-brand-orange" />
      </div>
      <h2 className="font-display font-bold text-xl text-brand-black">
        {name ? `Thanks, ${name.split(" ")[0]}!` : "Application submitted!"}
      </h2>
      <p className="text-sm text-brand-gray mt-2 max-w-sm">
        Your application for <span className="font-medium text-brand-ink">{skills.length} skill{skills.length !== 1 ? "s" : ""}</span> has
        been sent to your local cooperative federation for verification. This usually takes 24–48 hours.
      </p>

      <div className="w-full mt-6 space-y-2.5 text-left">
        <StatusRow label="Application Received" done />
        <StatusRow label="Document Verification" pending />
        <StatusRow label="Cooperative Federation Approval" pending />
        <StatusRow label="Profile Activated" pending />
      </div>
    </div>
  );
}

function StatusRow({ label, done }) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-neutral-50 border border-black/5">
      {done ? (
        <CheckCircle2 size={17} className="text-green-600 shrink-0" />
      ) : (
        <Clock size={17} className="text-brand-gray shrink-0" />
      )}
      <span className={`text-sm ${done ? "text-brand-ink font-medium" : "text-brand-gray"}`}>{label}</span>
    </div>
  );
}
