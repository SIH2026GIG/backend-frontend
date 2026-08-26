import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import { api } from "../lib/api";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please fill in both fields.");
      return;
    }

    try {
      const session = await api("/admin/login", {
        method: "POST",
        body: JSON.stringify(form),
      });
      sessionStorage.setItem("aasra_admin_auth", "true");
      sessionStorage.setItem("aasra_admin_token", session.token);
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4">
            <ShieldCheck size={22} className="text-brand-orange" />
          </div>
          <p className="font-display font-bold text-lg text-white">
            AASRA <span className="text-brand-orange">CONNECT</span>
          </p>
          <p className="text-sm text-white/50 mt-1">Cooperative Federation Admin Portal</p>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8">
          <h1 className="font-display font-bold text-xl text-brand-black mb-1">Staff Login</h1>
          <p className="text-sm text-brand-gray mb-6">Access restricted to authorized federation staff.</p>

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
                  placeholder="admin@aasraconnect.coop"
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
              Log In to Admin Panel <ArrowRight size={17} />
            </button>
          </form>
        </div>

        <Link to="/" className="block text-center text-sm text-white/40 hover:text-white/70 mt-6 transition-colors">
          ← Back to main site
        </Link>
      </div>
    </div>
  );
}
