import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, DollarSign, Building2, Bookmark, Star } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const typeColors = {
  "Full-time": "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  "Part-time": "bg-blue-500/15 text-blue-400 border-blue-500/20",
  "Remote": "bg-brand-purple/15 text-brand-purpleLight border-brand-purple/20",
  "Contract": "bg-amber-500/15 text-amber-400 border-amber-500/20",
  "Internship": "bg-pink-500/15 text-pink-400 border-pink-500/20",
};

const companyColors = ["from-purple-500 to-cyan-500", "from-blue-500 to-purple-500", "from-cyan-500 to-emerald-500", "from-amber-500 to-orange-500", "from-pink-500 to-purple-500", "from-emerald-500 to-cyan-500"];

export default function JobCard({ job, index = 0, saved, onSave }) {
  const { isDark } = useTheme();
  const colorIndex = job.company.length % companyColors.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -3 }}
      className={`rounded-2xl p-5 border transition-all duration-200 group relative ${
        isDark
          ? "bg-dark-card border-dark-border hover:border-brand-purple/30"
          : "bg-light-card border-light-border hover:border-brand-purple/25 shadow-sm hover:shadow-md"
      }`}
    >
      {/* Featured Badge */}
      {job.featured && (
        <div className="absolute top-3 right-3">
          <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-brand-purple/15 text-brand-purpleLight border border-brand-purple/20 font-mono">
            <Star size={9} fill="currentColor" /> Featured
          </span>
        </div>
      )}

      <Link to={`/jobs/${job._id}`}>
        <div className="flex items-start gap-4 mb-4">
          {/* Company Logo */}
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${companyColors[colorIndex]} flex items-center justify-center text-white font-display font-700 flex-shrink-0 text-sm`}>
            {job.company.slice(0, 2).toUpperCase()}
          </div>

          <div className="flex-1 min-w-0 pr-6">
            <h3 className={`font-display font-600 text-base mb-0.5 truncate group-hover:text-brand-purpleLight transition-colors ${isDark ? "text-white" : "text-slate-800"}`}>
              {job.title}
            </h3>
            <div className={`flex items-center gap-1.5 text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              <Building2 size={13} />
              <span>{job.company}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`text-xs px-2.5 py-1 rounded-full border font-mono ${typeColors[job.type] || typeColors["Full-time"]}`}>
            {job.type}
          </span>
          <span className={`text-xs px-2.5 py-1 rounded-full font-mono ${isDark ? "bg-dark-hover text-slate-400 border border-dark-border" : "bg-light-hover text-slate-500 border border-light-border"}`}>
            {job.category}
          </span>
        </div>

        <div className={`flex flex-wrap gap-3 text-xs ${isDark ? "text-slate-500" : "text-slate-400"}`}>
          <span className="flex items-center gap-1"><MapPin size={11} /> {job.location}</span>
          <span className="flex items-center gap-1"><DollarSign size={11} /> {job.salary}</span>
          <span className="flex items-center gap-1"><Clock size={11} /> {new Date(job.createdAt).toLocaleDateString()}</span>
        </div>
      </Link>

      {/* Bookmark */}
      {onSave && (
        <button
          onClick={(e) => { e.preventDefault(); onSave(job._id); }}
          className={`absolute bottom-4 right-4 p-1.5 rounded-lg transition-colors ${
            saved
              ? "text-brand-purple"
              : isDark ? "text-slate-600 hover:text-slate-400" : "text-slate-300 hover:text-slate-500"
          }`}
        >
          <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
        </button>
      )}
    </motion.div>
  );
}
