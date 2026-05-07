import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { jobsAPI } from "../api";
import { Plus, X } from "lucide-react";
import toast from "react-hot-toast";

export default function PostJob() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [reqInput, setReqInput] = useState("");
  const [form, setForm] = useState({
    title: "", company: "", location: "", type: "Full-time",
    category: "Engineering", salary: "", description: "", requirements: [],
  });

  const addReq = () => {
    if (reqInput.trim()) {
      setForm({ ...form, requirements: [...form.requirements, reqInput.trim()] });
      setReqInput("");
    }
  };

  const removeReq = (i) => {
    setForm({ ...form, requirements: form.requirements.filter((_, idx) => idx !== i) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await jobsAPI.create(form);
      toast.success("Job posted successfully!");
      navigate("/dashboard");
    } catch {
      toast.error("Failed to post job");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-3 py-2.5 rounded-xl bg-dark-bg border border-dark-border text-slate-200 text-sm outline-none focus:border-brand-purple/50 transition-colors";
  const labelClass = "text-xs font-600 text-slate-400 mb-1.5 block";

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="font-display font-700 text-3xl text-white mb-2">
        Post a <span className="brand-gradient-text">Job</span>
      </h1>
      <p className="text-slate-400 text-sm mb-8">Fill in the details to attract the best candidates</p>

      <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Job Title *</label>
            <input required className={inputClass} placeholder="e.g. Senior React Developer"
              value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <label className={labelClass}>Company *</label>
            <input required className={inputClass} placeholder="e.g. Acme Inc."
              value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Location *</label>
            <input required className={inputClass} placeholder="e.g. Dhaka / Remote"
              value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div>
            <label className={labelClass}>Salary</label>
            <input className={inputClass} placeholder="e.g. $50k - $80k"
              value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Job Type</label>
            <select className={inputClass} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {["Full-time", "Part-time", "Remote", "Contract", "Internship"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Category</label>
            <select className={inputClass} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {["Engineering", "Design", "Marketing", "Sales", "Finance", "HR", "Other"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>Description *</label>
          <textarea required rows={5} className={inputClass} placeholder="Describe the role, responsibilities, and team..."
            value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>

        <div>
          <label className={labelClass}>Requirements</label>
          <div className="flex gap-2 mb-3">
            <input className={`${inputClass} flex-1`} placeholder="Add a requirement..."
              value={reqInput} onChange={(e) => setReqInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addReq())} />
            <button type="button" onClick={addReq} className="p-2.5 rounded-xl brand-gradient text-white">
              <Plus size={16} />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.requirements.map((req, i) => (
              <span key={i} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full glass text-slate-300">
                {req}
                <button type="button" onClick={() => removeReq(i)} className="text-slate-500 hover:text-red-400">
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading}
          className="w-full py-3 rounded-xl brand-gradient text-white font-600 hover:opacity-90 transition-opacity disabled:opacity-50">
          {loading ? "Posting..." : "Post Job"}
        </button>
      </form>
    </div>
  );
}
