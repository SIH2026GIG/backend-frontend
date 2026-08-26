import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import RoleToggle from "../components/RoleToggle";
import { api, saveSession } from "../lib/api";

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please fill in both fields.");
      return;
    }

    try {
      const session = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ role, ...form }),
      });
      saveSession(session);
      navigate(session.user.role === "worker" ? "/worker-dashboard" : "/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout>
      <h1 className="font-display font-bold text-2xl text-brand-black">Welcome back</h1>
      <p className="text-sm text-brand-gray mt-1.5 mb-6">Log in to continue to AASRA CONNECT.</p>

      <RoleToggle role={role} setRole={setRole} />

      <form onSubmit={handleSubmit} className="space-y-4">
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
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium text-brand-ink">Password</label>
            <Link to="/forgot-password" className="text-xs font-medium text-brand-orange hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gray" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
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
          Log In as {role === "customer" ? "Customer" : "Worker"} <ArrowRight size={17} />
        </button>
      </form>

      <p className="text-sm text-brand-gray text-center mt-6">
        New to AASRA CONNECT?{" "}
        <Link to="/signup" className="font-semibold text-brand-black hover:text-brand-orange">
          Create an account
        </Link>
      </p>
      <Link
        to="/admin-login"
        className="mt-4 flex items-center justify-center gap-1.5 text-sm font-semibold text-brand-orange hover:text-brand-orange-dark"
      >
        <ShieldCheck size={15} /> Admin / Federation Staff Login
      </Link>
    </AuthLayout>
  );
}
