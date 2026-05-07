import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Zap, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

export function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch {
      toast.error("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl brand-gradient flex items-center justify-center mx-auto mb-4">
            <Zap size={20} className="text-white" />
          </div>
          <h1 className="font-display font-700 text-2xl text-white mb-1">Welcome back</h1>
          <p className="text-slate-400 text-sm">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
          <div>
            <label className="text-xs font-600 text-slate-400 mb-1.5 block">Email</label>
            <input
              type="email" required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-dark-bg border border-dark-border text-slate-200 text-sm outline-none focus:border-brand-purple/50 transition-colors"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-xs font-600 text-slate-400 mb-1.5 block">Password</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"} required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-dark-bg border border-dark-border text-slate-200 text-sm outline-none focus:border-brand-purple/50 transition-colors pr-10"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl brand-gradient text-white font-600 text-sm hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p className="text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link to="/register" className="text-brand-purpleLight hover:underline">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "jobseeker" });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.role);
      toast.success("Account created!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl brand-gradient flex items-center justify-center mx-auto mb-4">
            <Zap size={20} className="text-white" />
          </div>
          <h1 className="font-display font-700 text-2xl text-white mb-1">Create account</h1>
          <p className="text-slate-400 text-sm">Join thousands of job seekers and employers</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
          <div>
            <label className="text-xs font-600 text-slate-400 mb-1.5 block">Full Name</label>
            <input type="text" required value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-dark-bg border border-dark-border text-slate-200 text-sm outline-none focus:border-brand-purple/50 transition-colors"
              placeholder="John Doe" />
          </div>
          <div>
            <label className="text-xs font-600 text-slate-400 mb-1.5 block">Email</label>
            <input type="email" required value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-dark-bg border border-dark-border text-slate-200 text-sm outline-none focus:border-brand-purple/50 transition-colors"
              placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-xs font-600 text-slate-400 mb-1.5 block">Password</label>
            <input type="password" required value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-dark-bg border border-dark-border text-slate-200 text-sm outline-none focus:border-brand-purple/50 transition-colors"
              placeholder="••••••••" />
          </div>
          <div>
            <label className="text-xs font-600 text-slate-400 mb-1.5 block">I am a...</label>
            <div className="grid grid-cols-2 gap-2">
              {["jobseeker", "employer"].map((r) => (
                <button key={r} type="button" onClick={() => setForm({ ...form, role: r })}
                  className={`py-2.5 rounded-xl text-sm font-500 transition-all capitalize ${
                    form.role === r ? "brand-gradient text-white" : "glass text-slate-400 hover:text-white"
                  }`}>
                  {r === "jobseeker" ? "Job Seeker" : "Employer"}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl brand-gradient text-white font-600 text-sm hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Creating account..." : "Create Account"}
          </button>

          <p className="text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="text-brand-purpleLight hover:underline">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
