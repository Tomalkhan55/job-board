import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { jobsAPI } from "../api";
import { useAuth } from "../context/AuthContext";
import { Briefcase, Plus, Trash2, Eye, User } from "lucide-react";
import toast from "react-hot-toast";

export default function Dashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role === "employer") {
      jobsAPI.getMy()
        .then((res) => setJobs(res.data))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this job?")) return;
    try {
      await jobsAPI.delete(id);
      setJobs(jobs.filter((j) => j._id !== id));
      toast.success("Job deleted!");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Profile */}
      <div className="glass rounded-2xl p-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl brand-gradient flex items-center justify-center text-white font-display font-700 text-xl">
            {user?.name?.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <h1 className="font-display font-700 text-xl text-white">{user?.name}</h1>
            <p className="text-slate-400 text-sm font-mono">{user?.email}</p>
            <span className="text-xs px-2.5 py-1 rounded-full bg-brand-purple/15 text-brand-purpleLight border border-brand-purple/20 font-mono capitalize mt-1 inline-block">
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      {/* Employer: My Jobs */}
      {user?.role === "employer" && (
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-700 text-xl text-white flex items-center gap-2">
              <Briefcase size={20} className="text-brand-purple" />
              My Posted Jobs
            </h2>
            <Link to="/post-job" className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-xl brand-gradient text-white hover:opacity-90 transition-opacity">
              <Plus size={15} /> Post New Job
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-10 text-slate-500">Loading...</div>
          ) : jobs.length === 0 ? (
            <div className="glass rounded-2xl p-10 text-center">
              <Briefcase size={32} className="text-slate-600 mx-auto mb-3" />
              <p className="font-display font-600 text-white mb-1">No jobs posted yet</p>
              <p className="text-slate-500 text-sm mb-4">Post your first job to find great candidates</p>
              <Link to="/post-job" className="inline-flex items-center gap-1.5 text-sm px-5 py-2.5 rounded-xl brand-gradient text-white">
                <Plus size={15} /> Post a Job
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.map((job) => (
                <div key={job._id} className="glass rounded-2xl p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-600 text-white mb-0.5">{job.title}</h3>
                    <p className="text-slate-400 text-sm">{job.company} · {job.location} · {job.type}</p>
                    <p className="text-slate-600 text-xs font-mono mt-1">
                      Posted {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link to={`/jobs/${job._id}`} className="p-2 rounded-xl glass text-slate-400 hover:text-white transition-colors">
                      <Eye size={16} />
                    </Link>
                    <button onClick={() => handleDelete(job._id)} className="p-2 rounded-xl glass text-slate-400 hover:text-red-400 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Job Seeker */}
      {user?.role === "jobseeker" && (
        <div className="glass rounded-2xl p-8 text-center">
          <User size={32} className="text-brand-purple mx-auto mb-3" />
          <h2 className="font-display font-700 text-xl text-white mb-2">Find Your Dream Job</h2>
          <p className="text-slate-400 text-sm mb-5">Browse hundreds of opportunities from top companies</p>
          <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm px-6 py-3 rounded-xl brand-gradient text-white hover:opacity-90 transition-opacity">
            <Briefcase size={15} /> Browse Jobs
          </Link>
        </div>
      )}
    </div>
  );
}
