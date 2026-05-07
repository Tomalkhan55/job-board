import { useTheme } from "../context/ThemeContext";

export default function SkeletonCard() {
  const { isDark } = useTheme();
  return (
    <div className={`rounded-2xl p-5 border ${isDark ? "bg-dark-card border-dark-border" : "bg-light-card border-light-border"}`}>
      <div className="flex gap-4 mb-4">
        <div className={`w-11 h-11 rounded-xl skeleton ${isDark ? "bg-dark-hover" : "bg-slate-100"}`} />
        <div className="flex-1 space-y-2">
          <div className={`h-4 rounded-lg skeleton ${isDark ? "bg-dark-hover" : "bg-slate-100"}`} />
          <div className={`h-3 w-2/3 rounded-lg skeleton ${isDark ? "bg-dark-hover" : "bg-slate-100"}`} />
        </div>
      </div>
      <div className="flex gap-2 mb-4">
        <div className={`h-6 w-20 rounded-full skeleton ${isDark ? "bg-dark-hover" : "bg-slate-100"}`} />
        <div className={`h-6 w-24 rounded-full skeleton ${isDark ? "bg-dark-hover" : "bg-slate-100"}`} />
      </div>
      <div className="flex gap-4">
        <div className={`h-3 w-24 rounded skeleton ${isDark ? "bg-dark-hover" : "bg-slate-100"}`} />
        <div className={`h-3 w-20 rounded skeleton ${isDark ? "bg-dark-hover" : "bg-slate-100"}`} />
      </div>
    </div>
  );
}
