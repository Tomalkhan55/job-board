import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, Briefcase, Users, Building2, TrendingUp, ArrowRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { seedJobs } from "../data/seedJobs";
import JobCard from "../components/JobCard";

const categories = [
  { name: "Engineering", count: 142 },
  { name: "Design", count: 87 },
  { name: "Marketing", count: 63 },
  { name: "Sales", count: 94 },
  { name: "Finance", count: 51 },
  { name: "HR", count: 38 },
];

const stats = [
  { icon: Briefcase, label: "Active Jobs", value: "2,400+" },
  { icon: Building2, label: "Companies", value: "800+" },
  { icon: Users, label: "Job Seekers", value: "50,000+" },
  { icon: TrendingUp, label: "Hired This Month", value: "1,200+" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Home() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const featuredJobs = seedJobs.filter((j) => j.featured).slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${search}&location=${location}`);
  };

  const bg = isDark ? "bg-dark-bg" : "bg-light-bg";
  const cardBg = isDark ? "bg-dark-card border-dark-border" : "bg-light-card border-light-border shadow-sm";
  const text = isDark ? "text-white" : "text-slate-800";
  const muted = isDark ? "text-slate-400" : "text-slate-500";

  return (
    <div className={`min-h-screen ${bg}`}>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 text-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-brand-purple/8 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div {...fadeUp(0.1)} className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm mb-6 ${isDark ? "bg-dark-card border-dark-border text-brand-purpleLight" : "bg-white border-light-border text-brand-purple shadow-sm"}`}>
            <TrendingUp size={14} />
            <span className="font-mono">1,200+ jobs added this week</span>
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className={`font-display font-700 text-5xl md:text-6xl leading-tight mb-4 ${text}`}>
            Find Your <span className="brand-gradient-text">Dream Job</span><br />Today
          </motion.h1>

          <motion.p {...fadeUp(0.3)} className={`text-lg mb-10 max-w-xl mx-auto ${muted}`}>
            Browse thousands of jobs from top companies. Your next opportunity is just a search away.
          </motion.p>

          {/* Search Bar */}
          <motion.form {...fadeUp(0.4)} onSubmit={handleSearch}
            className={`rounded-2xl p-2 flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto mb-16 border ${isDark ? "bg-dark-card border-dark-border" : "bg-white border-light-border shadow-md"}`}>
            <div className="flex items-center gap-2 flex-1 px-3">
              <Search size={16} className={muted} />
              <input type="text" placeholder="Job title or keyword..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                className={`flex-1 bg-transparent text-sm outline-none ${text} placeholder:text-slate-500`} />
            </div>
            <div className={`flex items-center gap-2 px-3 sm:border-l ${isDark ? "border-dark-border" : "border-light-border"}`}>
              <MapPin size={16} className={muted} />
              <input type="text" placeholder="Location..."
                value={location} onChange={(e) => setLocation(e.target.value)}
                className={`flex-1 bg-transparent text-sm outline-none ${text} placeholder:text-slate-500`} />
            </div>
            <button type="submit" className="px-6 py-2.5 rounded-xl brand-gradient text-white text-sm font-600 hover:opacity-90 transition-opacity flex-shrink-0">
              Search
            </button>
          </motion.form>

          {/* Stats */}
          <motion.div {...fadeUp(0.5)} className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className={`rounded-xl p-4 text-center border ${cardBg}`}>
                  <div className="w-9 h-9 rounded-lg brand-gradient flex items-center justify-center mx-auto mb-2">
                    <Icon size={16} className="text-white" />
                  </div>
                  <p className={`font-display font-700 text-xl ${text}`}>{stat.value}</p>
                  <p className={`text-xs mt-0.5 ${muted}`}>{stat.label}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 {...fadeUp(0)} className={`font-display font-700 text-2xl mb-8 text-center ${text}`}>
            Browse by <span className="brand-gradient-text">Category</span>
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -3 }}
                onClick={() => navigate(`/jobs?category=${cat.name}`)}
                className={`rounded-xl p-4 text-center border transition-all ${cardBg} hover:border-brand-purple/30 group`}
              >
                <p className={`text-sm font-500 group-hover:text-brand-purpleLight transition-colors ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {cat.name}
                </p>
                <p className={`text-xs mt-1 font-mono ${muted}`}>{cat.count} jobs</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className={`font-display font-700 text-2xl ${text}`}>
              Featured <span className="brand-gradient-text">Jobs</span>
            </h2>
            <button onClick={() => navigate("/jobs")} className={`flex items-center gap-1.5 text-sm ${muted} hover:text-brand-purpleLight transition-colors`}>
              View all <ArrowRight size={15} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredJobs.map((job, i) => (
              <JobCard key={job._id} job={job} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
