import { Link } from "react-router-dom";
import { ArrowRight, AlertCircle } from "lucide-react";
import Hero from "../components/Hero.jsx";
import BuildingBlocks from "../components/BuildingBlocks.jsx";
import ArchDiagram from "../components/ArchDiagram.jsx";
import ImpactCards from "../components/ImpactCards.jsx";

const manualTasks = [
  "Create profile in HRMS",
  "Set up email account",
  "Raise IT ticket for laptop + tools",
  "Add to right Slack channels",
  "Share onboarding documents",
  "Enroll in mandatory training",
  "Schedule 1:1 + team intros",
  "Assign a buddy",
  "Send welcome email",
  "Follow up daily for 30 days",
];

export default function Explainer() {
  return (
    <>
      <Hero />

      <section className="py-16 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <span className="pill pill-accent mb-4">The problem</span>
            <h2 className="text-3xl font-semibold tracking-tight mt-3">
              The same 10 things, every single hire.
            </h2>
            <p className="text-muted mt-4 leading-relaxed">
              For one new joiner this is 2–3 hours of HR time. For 10 hires a month, that's
              an entire week spent on coordination — and one missed step lands as an
              awkward Day 1 for someone you just hired.
            </p>
            <p className="text-muted mt-3 leading-relaxed">
              The work is repetitive, sequential, and spread across 7+ tools. It's exactly
              the shape of work an agent should do.
            </p>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-2 text-sm text-muted mb-4">
              <AlertCircle size={14} className="text-accent" />
              <span>Manual checklist · per hire</span>
            </div>
            <ul className="space-y-2">
              {manualTasks.map((t, i) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <span className="mono text-xs text-muted w-5">{String(i + 1).padStart(2, "0")}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <BuildingBlocks />
      <ArchDiagram />
      <ImpactCards />

      <section className="py-20 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Watch it run.
          </h2>
          <p className="text-muted mt-3 max-w-xl mx-auto">
            One sentence in. Nine actions, seven tools, a 30-day engagement plan out.
          </p>
          <Link to="/demo" className="btn btn-primary mt-8">
            Try the live demo
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
