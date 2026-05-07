import { Link } from "react-router-dom";
import { ArrowRight, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <span className="pill pill-accent mb-6">Agentic HR · 7 tools · 9 actions</span>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
            How Libra AI automates<br />
            <span className="text-muted">employee onboarding.</span>
          </h1>
          <p className="text-lg text-muted mt-6 max-w-2xl">
            One command. Nine actions. Seven tools. Zero manual work.
            Watch HR's 3-hour onboarding ritual collapse into a 12-second agent run.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <Link to="/demo" className="btn btn-primary">
              Try the demo
              <ArrowRight size={16} />
            </Link>
            <Link to="/connections" className="btn">
              <Terminal size={14} />
              See connected tools
            </Link>
          </div>
        </div>

        <div className="mt-16 card p-5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-muted mb-3">
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="ml-2 mono">hr@company · libra cli</span>
          </div>
          <div className="mono text-sm leading-relaxed">
            <span className="text-muted">$</span>{" "}
            <span className="text-text">libra onboard</span>{" "}
            <span className="text-accent">"Priya Sharma, Software Engineer, joining May 12, reporting to Vikram"</span>
            <div className="mt-3 text-muted">
              → Plan: 9 actions across 7 tools<br />
              → ETA: ~12s<br />
              → Engagement autopilot: Day 1 → Day 30
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
