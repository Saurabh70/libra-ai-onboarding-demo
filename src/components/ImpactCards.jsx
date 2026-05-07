import { Clock, ListChecks, Plug2, Calendar } from "lucide-react";

const cards = [
  { Icon: Clock, big: "10s", small: "vs 2–3 hours manual", label: "Setup time per hire" },
  { Icon: ListChecks, big: "9", small: "per onboarding", label: "Automated actions" },
  { Icon: Plug2, big: "7", small: "via MCP", label: "Connected tools" },
  { Icon: Calendar, big: "30 days", small: "of follow-ups", label: "Engagement autopilot" },
];

export default function ImpactCards() {
  return (
    <section className="py-16 border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <span className="pill mb-4">Impact</span>
          <h2 className="text-3xl font-semibold tracking-tight mt-3">What changes for HR.</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cards.map(({ Icon, big, small, label }) => (
            <div key={label} className="card card-hover p-6">
              <Icon size={16} className="text-muted" />
              <div className="text-4xl font-semibold tracking-tight mt-4 mono">{big}</div>
              <div className="text-sm text-muted mt-1">{label}</div>
              <div className="text-xs text-muted mt-3 pt-3 border-t border-border">{small}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
