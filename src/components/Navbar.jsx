import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, LogOut, Plus, User, Briefcase, Sun, Moon, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleLogout = () => { logout(); navigate("/"); setMenuOpen(false); };

  const navClass = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    scrolled
      ? isDark ? "bg-dark-card/90 backdrop-blur-xl border-b border-dark-border" : "bg-white/90 backdrop-blur-xl border-b border-light-border shadow-sm"
      : "bg-transparent"
  }`;

  const linkClass = `text-sm transition-colors ${isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-800"}`;

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={navClass}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center glow">
            <Zap size={16} className="text-white" />
          </div>
          <span className={`font-display font-700 text-lg ${isDark ? "text-white" : "text-slate-800"}`}>
            Job<span className="brand-gradient-text">Board</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          <Link to="/jobs" className={`flex items-center gap-1.5 px-3 py-2 rounded-lg ${linkClass}`}>
            <Briefcase size={15} /> Browse Jobs
          </Link>

          {user ? (
            <>
              {user.role === "employer" && (
                <Link to="/post-job" className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-xl brand-gradient text-white hover:opacity-90 transition-opacity">
                  <Plus size={15} /> Post Job
                </Link>
              )}
              <Link to="/dashboard" className={`flex items-center gap-1.5 px-3 py-2 rounded-lg ${linkClass}`}>
                <User size={15} /> Dashboard
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-red-400 transition-colors px-3 py-2">
                <LogOut size={15} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={`px-4 py-2 ${linkClass}`}>Log in</Link>
              <Link to="/register" className="text-sm px-4 py-2 rounded-xl brand-gradient text-white hover:opacity-90 transition-opacity">
                Sign up
              </Link>
            </>
          )}

          {/* Theme Toggle */}
          <button onClick={toggle} className={`ml-1 p-2 rounded-lg transition-colors ${isDark ? "text-slate-400 hover:text-white hover:bg-dark-hover" : "text-slate-500 hover:text-slate-800 hover:bg-light-hover"}`}>
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-2">
          <button onClick={toggle} className={`p-2 rounded-lg ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className={`p-2 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t px-6 py-4 space-y-2 ${isDark ? "bg-dark-card border-dark-border" : "bg-white border-light-border"}`}
          >
            <Link to="/jobs" onClick={() => setMenuOpen(false)} className={`flex items-center gap-2 py-2 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              <Briefcase size={15} /> Browse Jobs
            </Link>
            {user ? (
              <>
                {user.role === "employer" && (
                  <Link to="/post-job" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 py-2 text-sm text-brand-purpleLight">
                    <Plus size={15} /> Post Job
                  </Link>
                )}
                <Link to="/dashboard" onClick={() => setMenuOpen(false)} className={`flex items-center gap-2 py-2 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  <User size={15} /> Dashboard
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-2 py-2 text-sm text-red-400 w-full">
                  <LogOut size={15} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className={`block py-2 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>Log in</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="block py-2 text-sm text-brand-purpleLight">Sign up</Link>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
