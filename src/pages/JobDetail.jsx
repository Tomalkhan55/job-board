import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { jobsAPI } from "../api";
import { useAuth } from "../context/AuthContext";
import { MapPin, Clock, DollarSign, Building2, Briefcase, ArrowLeft, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    jobsAPI.getOne(id)
      .then((res) => setJob(res.data))
      .catch(() => navigate("/jobs"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Delete this job?")) return;
    try {
      await jobsAPI.delete(id);
      toast.success("Job deleted!");
      navigate("/dashboard");
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" />
    </div>
  );

  if (!job) return null;

  const isOwner = user?._id === job.postedBy?._id;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors">
        <ArrowLeft size={16} /> Back to jobs
      </button>

      <div className="glass rounded-2xl p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl brand-gradient flex items-center justify-center text-white font-display font-700 text-xl">
              {job.company.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="font-display font-700 text-2xl text-white mb-1">{job.title}</h1>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Building2 size={14} />
                <span>{job.company}</span>
              </div>
            </div>
          </div>
          {isOwner && (
            <button onClick={handleDelete} className="p-2 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors">
              <Trash2 size={18} />
            </button>
          )}
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-3 mb-6">
          <span className="flex items-center gap-1.5 text-sm glass px-3 py-1.5 rounded-lg text-slate-300">
            <MapPin size={13} className="text-brand-purpleLight" /> {job.location}
          </span>
          <span className="flex items-center gap-1.5 text-sm glass px-3 py-1.5 rounded-lg text-slate-300">
            <Briefcase size={13} className="text-brand-cyan" /> {job.type}
          </span>
          <span className="flex items-center gap-1.5 text-sm glass px-3 py-1.5 rounded-lg text-slate-300">
            <DollarSign size={13} className="text-emerald-400" /> {job.salary}
          </span>
          <span className="flex items-center gap-1.5 text-sm glass px-3 py-1.5 rounded-lg text-slate-300">
            <Clock size={13} className="text-amber-400" /> {new Date(job.createdAt).toLocaleDateString()}
          </span>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h2 className="font-display font-600 text-white text-lg mb-3">Job Description</h2>
          <p className="text-slate-400 leading-relaxed whitespace-pre-line">{job.description}</p>
        </div>

        {/* Requirements */}
        {job.requirements?.length > 0 && (
          <div className="mb-8">
            <h2 className="font-display font-600 text-white text-lg mb-3">Requirements</h2>
            <ul className="space-y-2">
              {job.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2.5 text-slate-400 text-sm">
                  <span className="w-5 h-5 rounded-full brand-gradient flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">✓</span>
                  {req}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Apply */}
        {!isOwner && (
          <button className="w-full py-3.5 rounded-xl brand-gradient text-white font-600 hover:opacity-90 transition-opacity">
            Apply for this Position
          </button>
        )}
      </div>
    </div>
  );
}
