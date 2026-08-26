import { useState } from "react";
import { User, Mail, Phone, MapPin, LogOut, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import { getCurrentUser } from "../../lib/api";

export default function DashboardProfile() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [form, setForm] = useState({
    name: currentUser?.name || "Priya Nair",
    email: currentUser?.email || "priya.nair@example.com",
    phone: currentUser?.phone || "+91 98765 43210",
    address: "Plot No. 123, Kalinga Nagar, Bhubaneswar, Odisha",
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    // TODO: replace with real API call once backend is ready
    console.log("Profile update:", form);
    setSaved(true);
  };

  return (
    <DashboardLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Profile</h1>
      <p className="text-sm text-brand-gray mt-1">Manage your personal information.</p>

      <div className="mt-6 bg-white rounded-2xl border border-black/10 p-6 sm:p-8 max-w-lg">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-brand-black text-white flex items-center justify-center text-xl font-semibold">
            {form.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-brand-black">{form.name}</p>
            <p className="text-sm text-brand-gray">{currentUser?.role === "worker" ? "Worker account" : "Customer account"}</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <Field icon={User} label="Full name" name="name" value={form.name} onChange={handleChange} />
          <Field icon={Mail} label="Email address" name="email" value={form.email} onChange={handleChange} type="email" />
          <Field icon={Phone} label="Phone number" name="phone" value={form.phone} onChange={handleChange} type="tel" />
          <Field icon={MapPin} label="Default address" name="address" value={form.address} onChange={handleChange} textarea />

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-5 py-3 rounded-xl transition-colors"
          >
            <Save size={16} /> Save Changes
          </button>
          {saved && <p className="text-sm text-green-600">Profile updated.</p>}
        </form>
      </div>

      <button
        onClick={() => navigate("/")}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700"
      >
        <LogOut size={16} /> Log Out
      </button>
    </DashboardLayout>
  );
}

function Field({ icon: Icon, label, name, value, onChange, type = "text", textarea }) {
  return (
    <div>
      <label className="text-sm font-medium text-brand-ink mb-1.5 block">{label}</label>
      <div className="relative">
        <Icon size={17} className={`absolute left-3.5 text-brand-gray ${textarea ? "top-3.5" : "top-1/2 -translate-y-1/2"}`} />
        {textarea ? (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            rows={2}
            className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
          />
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
          />
        )}
      </div>
    </div>
  );
}
