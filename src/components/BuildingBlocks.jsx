import { Bot, Database, Workflow, Plug } from "lucide-react";

const blocks = [
  {
    icon: Bot,
    title: "Agentic system",
    body:
      "Libra doesn't just answer — it acts. It breaks 'onboard Priya' into 9 ordered steps, handles dependencies (no Slack invite without an email), retries failures, and escalates when something is stuck.",
    accent: "text-accent",
  },
  {
    icon: Database,
    title: "RAG knowledge",
    body:
      "Libra reads your company's docs, rosters and policies. The IT ticket lists exactly what an SWE needs, the buddy is someone who joined 3–6 months ago — never guessed, always retrieved.",
    accent: "text-accent",
  },
  {
    icon: Workflow,
    title: "Skills",
    body:
      "Three pre-built workflows: Setup (Day −3 → 1), Engage (Day 1 → 30 check-ins, surveys, nudges), and Monitor (daily watch + weekly HR report with risk flags).",
    accent: "text-success",
  },
  {
    icon: Plug,
    title: "MCP tools",
    body:
      "7 tools connected via Model Context Protocol — HRMS, Google Workspace, Slack, Jira, Calendar, LMS, Email. Adding a new tool is like plugging in USB: capabilities are discovered, not hardcoded.",
    accent: "text-accent",
  },
];

export default function BuildingBlocks() {
  return (
    <section className="py-16 border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <span className="pill mb-4">Building blocks</span>
          <h2 className="text-3xl font-semibold tracking-tight mt-3">Four pieces, one outcome.</h2>
          <p className="text-muted mt-2 max-w-2xl">
            Libra is built on four primitives. Together they turn a sentence from HR into completed work across seven systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {blocks.map(({ icon: Icon, title, body, accent }) => (
            <div key={title} className="card card-hover p-6">
              <div className={`w-10 h-10 rounded-lg border border-border bg-surface2 flex items-center justify-center mb-4 ${accent}`}>
                <Icon size={18} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
              <p className="text-sm text-muted leading-relaxed mt-2">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
