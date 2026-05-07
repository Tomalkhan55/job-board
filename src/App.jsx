import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import { Login, Register } from "./pages/Auth";
import PostJob from "./pages/PostJob";
import Dashboard from "./pages/Dashboard";

function ProtectedRoute({ children, employerOnly }) {
  const { user, loading } = useAuth();
  const { isDark } = useTheme();
  if (loading) return (
    <div className={`flex items-center justify-center min-h-screen ${isDark ? "bg-dark-bg" : "bg-light-bg"}`}>
      <div className="w-8 h-8 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" />
    </div>
  );
  if (!user) return <Navigate to="/login" />;
  if (employerOnly && user.role !== "employer") return <Navigate to="/dashboard" />;
  return children;
}

function AppContent() {
  const { isDark } = useTheme();
  return (
    <div className={`min-h-screen ${isDark ? "bg-dark-bg text-slate-200" : "bg-light-bg text-slate-700"}`}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/post-job" element={<ProtectedRoute employerOnly><PostJob /></ProtectedRoute>} />
      </Routes>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: isDark ? "#12121A" : "#fff",
            color: isDark ? "#E2E8F0" : "#1E293B",
            border: `1px solid ${isDark ? "#1E1E2E" : "#E5E7EB"}`,
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
