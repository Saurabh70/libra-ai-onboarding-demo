import { LayoutDashboard, AlertTriangle, AlertOctagon, CheckCircle2 } from "lucide-react";
import { onboardings, metrics } from "../data/dashboard.js";

const statusMap = {
  "on-track": {
    pill: "pill-success",
    label: "On track",
    border: "border-l-success",
    Icon: CheckCircle2,
    iconClass: "text-success",
  },
  "needs-attention": {
    pill: "pill-accent",
    label: "Needs attention",
    border: "border-l-accent",
    Icon: AlertTriangle,
    iconClass: "text-accent",
  },
  "at-risk": {
    pill: "pill-strong",
    label: "At risk",
    border: "border-l-accent",
    Icon: AlertOctagon,
    iconClass: "text-accent",
  },
};

export default function Dashboard() {
  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-1">
        <LayoutDashboard size={14} className="text-accent" />
        <h3 className="font-semibold">HR dashboard</h3>
      </div>
      <p className="text-sm text-muted mb-6">
        Live overview of every active onboarding and the rolling 30-day metrics.
      </p>

      {/* Metrics row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {metrics.map((m) => (
          <div key={m.label} className="border border-border rounded-md p-4 bg-surface2">
            <div className="text-2xl font-semibold mono">{m.value}</div>
            <div className="text-xs text-muted mt-1">{m.label}</div>
            <div className="text-[10px] text-muted mt-2 pt-2 border-t border-border">{m.hint}</div>
          </div>
        ))}
      </div>

      {/* Onboarding cards */}
      <div className="text-xs text-muted mb-3 mono uppercase tracking-wider">Active onboardings · {onboardings.length}</div>
      <div className="space-y-2">
        {onboardings.map((o) => {
          const s = statusMap[o.status];
          const { Icon } = s;
          return (
            <div
              key={o.name}
              className={`border border-border ${s.border} border-l-4 rounded-md px-4 py-3 bg-surface2 flex items-center gap-4`}
            >
              <Icon size={16} className={s.iconClass} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{o.name}</span>
                  <span className="text-xs text-muted">· {o.role}</span>
                </div>
                <div className="text-xs text-muted mt-0.5">{o.note}</div>
              </div>
              <div className="text-right shrink-0">
                <span className={`pill ${s.pill}`}>{s.label}</span>
                <div className="text-[11px] text-muted mt-1 mono">Day {o.day}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
