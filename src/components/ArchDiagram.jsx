import { Terminal, Cpu, Database, Calendar, Mail, Hash, Ticket, Users, GraduationCap, Send, FolderPlus } from "lucide-react";

const skills = [
  { name: "Setup", desc: "Day −3 → 1" },
  { name: "Engage", desc: "Day 1 → 30" },
  { name: "Monitor", desc: "continuous" },
];

const toolIcons = [
  { Icon: Users, label: "HRMS" },
  { Icon: Mail, label: "Workspace" },
  { Icon: Hash, label: "Slack" },
  { Icon: Ticket, label: "Jira" },
  { Icon: Calendar, label: "Calendar" },
  { Icon: GraduationCap, label: "LMS" },
  { Icon: Send, label: "Email" },
];

function Box({ children, className = "" }) {
  return (
    <div className={`card px-4 py-3 text-sm ${className}`}>{children}</div>
  );
}

export default function ArchDiagram() {
  return (
    <section className="py-16 border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <span className="pill mb-4">Architecture</span>
          <h2 className="text-3xl font-semibold tracking-tight mt-3">From sentence to seven systems.</h2>
          <p className="text-muted mt-2 max-w-2xl">
            HR types a sentence. Libra plans, retrieves what it needs, picks the right skill, and calls tools through MCP.
          </p>
        </div>

        <div className="card p-8 relative overflow-hidden">
          {/* HR command */}
          <div className="flex justify-center">
            <Box className="!card flex items-center gap-3">
              <Terminal size={14} className="text-accent" />
              <span className="mono text-xs">"Onboard Priya Sharma, Software Engineer, May 12, → Vikram"</span>
            </Box>
          </div>

          <div className="h-8 flex justify-center">
            <div className="w-px bg-border" />
          </div>

          {/* Orchestrator + RAG */}
          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-8">
              <div className="card border-accent/40 bg-accent/5 p-4 text-center">
                <div className="flex items-center justify-center gap-2">
                  <Cpu size={16} className="text-accent" />
                  <span className="font-semibold">Orchestrator</span>
                </div>
                <div className="text-xs text-muted mt-1">plan · execute · retry · escalate</div>
              </div>
            </div>
            <div className="col-span-4">
              <div className="card p-4">
                <div className="flex items-center gap-2 text-accent">
                  <Database size={14} />
                  <span className="text-sm font-medium">RAG knowledge</span>
                </div>
                <div className="text-xs text-muted mt-2 space-y-1">
                  <div>· role templates</div>
                  <div>· team rosters</div>
                  <div>· policies & docs</div>
                  <div>· calendars</div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-8 flex justify-center">
            <div className="w-px bg-border" />
          </div>

          {/* Skills */}
          <div className="grid grid-cols-3 gap-4">
            {skills.map((s) => (
              <div key={s.name} className="card p-4 text-center">
                <div className="text-sm font-semibold">{s.name}</div>
                <div className="text-xs text-muted mt-1 mono">{s.desc}</div>
              </div>
            ))}
          </div>

          <div className="h-8 flex justify-center">
            <div className="w-px bg-border" />
          </div>

          {/* MCP layer */}
          <div className="card border-dashed p-4">
            <div className="text-xs text-muted mb-3 mono uppercase tracking-wider">MCP layer · 7 tools</div>
            <div className="grid grid-cols-7 gap-3">
              {toolIcons.map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <div className="w-9 h-9 rounded-md border border-border bg-surface2 flex items-center justify-center">
                    <Icon size={14} className="text-muted" />
                  </div>
                  <span className="text-[11px] text-muted mono">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
