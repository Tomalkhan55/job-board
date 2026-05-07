import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { jobsAPI } from "../api";
import { seedJobs } from "../data/seedJobs";
import JobCard from "../components/JobCard";
import SkeletonCard from "../components/SkeletonCard";
import { useTheme } from "../context/ThemeContext";
import { Search, SlidersHorizontal, X } from "lucide-react";

const categories = ["All", "Engineering", "Design", "Marketing", "Sales", "Finance", "HR", "Other"];
const types = ["All", "Full-time", "Part-time", "Remote", "Contract", "Internship"];
const sortOptions = ["Newest", "Oldest"];
const JOBS_PER_PAGE = 8;

export default function Jobs() {
  const { isDark } = useTheme();
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem("savedJobs") || "[]"));
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Try API first, fall back to seed data
    jobsAPI.getAll({ search, category, type })
      .then((res) => setJobs(res.data))
      .catch(() => {
        // Use seed data as fallback
        let filtered = seedJobs.filter((j) => {
          const matchSearch = !search || j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase());
          const matchCategory = category === "All" || j.category === category;
          const matchType = type === "All" || j.type === type;
          return matchSearch && matchCategory && matchType;
        });
        setJobs(filtered);
      })
      .finally(() => setLoading(false));
    setPage(1);
  }, [search, category, type]);

  const toggleSave = (id) => {
    const updated = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id];
    setSaved(updated);
    localStorage.setItem("savedJobs", JSON.stringify(updated));
  };

  const sorted = [...jobs].sort((a, b) =>
    sort === "Newest"
      ? new Date(b.createdAt) - new Date(a.createdAt)
      : new Date(a.createdAt) - new Date(b.createdAt)
  );

  const paginated = sorted.slice(0, page * JOBS_PER_PAGE);
  const hasMore = paginated.length < sorted.length;

  const bg = isDark ? "bg-dark-bg" : "bg-light-bg";
  const cardBg = isDark ? "bg-dark-card border-dark-border" : "bg-white border-light-border shadow-sm";
  const text = isDark ? "text-white" : "text-slate-800";
  const muted = isDark ? "text-slate-400" : "text-slate-500";
  const inputBg = isDark ? "bg-dark-card border-dark-border text-slate-200" : "bg-white border-light-border text-slate-700";

  const FilterBtn = ({ active, onClick, children }) => (
    <button onClick={onClick} className={`px-3 py-1.5 rounded-lg text-xs font-500 transition-all whitespace-nowrap ${
      active ? "brand-gradient text-white" : `border ${isDark ? "border-dark-border text-slate-400 hover:text-white" : "border-light-border text-slate-500 hover:text-slate-800"}`
    }`}>
      {children}
    </button>
  );

  return (
    <div className={`min-h-screen ${bg} pt-20`}>
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className={`font-display font-700 text-3xl mb-1 ${text}`}>
            Browse <span className="brand-gradient-text">Jobs</span>
          </h1>
          <p className={`text-sm ${muted}`}>{sorted.length} jobs found</p>
        </motion.div>

        {/* Search + Filter Toggle */}
        <div className="flex gap-3 mb-5">
          <div className={`flex items-center gap-2 flex-1 px-4 py-2.5 rounded-xl border ${inputBg}`}>
            <Search size={15} className={muted} />
            <input type="text" placeholder="Search jobs..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-500" />
            {search && <button onClick={() => setSearch("")}><X size={14} className={muted} /></button>}
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-500 transition-colors ${
              showFilters ? "brand-gradient text-white border-transparent" : `${cardBg} ${muted}`
            }`}>
            <SlidersHorizontal size={15} />
            <span className="hidden sm:block">Filters</span>
          </button>
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`rounded-2xl border p-5 mb-6 space-y-4 ${cardBg}`}
            >
              <div>
                <p className={`text-xs font-600 mb-2 ${muted}`}>Category</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => <FilterBtn key={c} active={category === c} onClick={() => setCategory(c)}>{c}</FilterBtn>)}
                </div>
              </div>
              <div>
                <p className={`text-xs font-600 mb-2 ${muted}`}>Job Type</p>
                <div className="flex flex-wrap gap-2">
                  {types.map((t) => <FilterBtn key={t} active={type === t} onClick={() => setType(t)}>{t}</FilterBtn>)}
                </div>
              </div>
              <div>
                <p className={`text-xs font-600 mb-2 ${muted}`}>Sort By</p>
                <div className="flex gap-2">
                  {sortOptions.map((s) => <FilterBtn key={s} active={sort === s} onClick={() => setSort(s)}>{s}</FilterBtn>)}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Filters */}
        {(category !== "All" || type !== "All") && (
          <div className="flex gap-2 mb-5 flex-wrap">
            {category !== "All" && (
              <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-brand-purple/15 text-brand-purpleLight border border-brand-purple/20">
                {category} <button onClick={() => setCategory("All")}><X size={11} /></button>
              </span>
            )}
            {type !== "All" && (
              <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/20">
                {type} <button onClick={() => setType("All")}><X size={11} /></button>
              </span>
            )}
          </div>
        )}

        {/* Jobs Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : sorted.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`text-center py-20 rounded-2xl border ${cardBg}`}>
            <p className={`font-display font-600 text-xl mb-2 ${text}`}>No jobs found</p>
            <p className={`text-sm ${muted}`}>Try adjusting your search or filters</p>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {paginated.map((job, i) => (
                <JobCard key={job._id} job={job} index={i} saved={saved.includes(job._id)} onSave={toggleSave} />
              ))}
            </div>
            {hasMore && (
              <div className="text-center mt-8">
                <button onClick={() => setPage(p => p + 1)}
                  className={`px-6 py-2.5 rounded-xl border text-sm font-500 transition-all ${cardBg} ${muted} hover:border-brand-purple/30`}>
                  Load more jobs
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
