import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Phone, Eye, EyeOff, ArrowRight } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import RoleToggle from "../components/RoleToggle";
import { api, saveSession } from "../lib/api";

export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.phone || !form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      const session = await api("/auth/signup", {
        method: "POST",
        body: JSON.stringify({ role, ...form }),
      });
      saveSession(session);
      navigate(session.user.role === "worker" ? "/worker-onboarding" : "/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Create your account</h1>
      <p className="text-sm text-brand-gray mt-1.5 mb-6">Join thousands using AASRA CONNECT.</p>

      <RoleToggle role={role} setRole={setRole} />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-brand-ink mb-1.5 block">Full name</label>
          <div className="relative">
            <User size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray" />
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ramesh Kumar"
              className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-brand-ink mb-1.5 block">Phone number</label>
          <div className="relative">
            <Phone size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray" />
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-brand-ink mb-1.5 block">Email address</label>
          <div className="relative">
            <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-brand-ink mb-1.5 block">Password</label>
          <div className="relative">
            <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              className="w-full bg-white border border-black/10 rounded-xl pl-10 pr-10 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-gray"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold py-3.5 rounded-xl transition-colors"
        >
          {role === "worker" ? "Continue to Verification" : "Create Account"} <ArrowRight size={17} />
        </button>

        <p className="text-xs text-brand-gray text-center">
          By signing up, you agree to our Terms of Service and Privacy Policy.
        </p>
      </form>

      <p className="text-sm text-brand-gray text-center mt-6">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand-black hover:text-brand-orange">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
