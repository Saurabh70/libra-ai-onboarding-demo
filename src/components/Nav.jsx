import { NavLink, Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const linkClass = ({ isActive }) =>
  `text-sm transition-colors ${
    isActive ? "text-text" : "text-muted hover:text-text"
  }`;

export default function Nav() {
  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-md bg-accent/15 border border-accent/40 flex items-center justify-center">
            <Sparkles size={14} className="text-accent" />
          </div>
          <span className="font-semibold tracking-tight">Libra<span className="text-accent">.</span>AI</span>
          <span className="pill ml-2">Onboarding</span>
        </Link>
        <nav className="flex items-center gap-6">
          <NavLink to="/" end className={linkClass}>How it works</NavLink>
          <NavLink to="/demo" className={linkClass}>Live demo</NavLink>
          <NavLink to="/knowledge" className={linkClass}>Knowledge</NavLink>
          <NavLink to="/connections" className={linkClass}>Connections</NavLink>
          <Link to="/demo" className="btn btn-primary !py-1.5 !px-3 !text-xs">Try the demo</Link>
        </nav>
      </div>
    </header>
  );
}
