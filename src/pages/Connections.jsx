import { Plug, Sparkles } from "lucide-react";
import ToolCard from "../components/ToolCard.jsx";
import { tools } from "../data/tools.js";

export default function Connections() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <span className="pill mb-3">MCP layer</span>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3">7 tools, one protocol.</h1>
        <p className="text-muted mt-2 max-w-2xl">
          Libra connects to your stack via the Model Context Protocol. Each tool advertises
          its capabilities; the agent discovers and calls them — no per-tool integration code.
        </p>
      </div>

      <div className="card p-5 mb-6 border-accent/30 bg-accent/5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-md bg-accent/15 border border-accent/40 flex items-center justify-center shrink-0">
            <Plug size={16} className="text-accent" />
          </div>
          <div>
            <div className="font-semibold flex items-center gap-2">
              <span>{tools.length} tools connected</span>
              <span className="pill pill-accent"><Sparkles size={10} /> live</span>
            </div>
            <div className="text-sm text-muted mt-1">
              Capabilities are discovered automatically. Adding a new tool is plug-and-play —
              point Libra at the MCP endpoint and it appears here.
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((t) => (
          <ToolCard key={t.name} tool={t} />
        ))}
      </div>

      <div className="mt-10 card p-6">
        <div className="text-xs text-muted mono uppercase tracking-wider mb-3">How it works</div>
        <ol className="space-y-2 text-sm text-muted">
          <li><span className="text-text">1.</span> Each tool exposes a manifest of capabilities (name, inputs, outputs) over MCP.</li>
          <li><span className="text-text">2.</span> Libra reads the manifest and treats every capability as a function it can call.</li>
          <li><span className="text-text">3.</span> The orchestrator picks the right tool for each step in the plan, with no glue code per integration.</li>
          <li><span className="text-text">4.</span> Add a new tool: drop in its MCP endpoint. Libra picks up new capabilities on the next run.</li>
        </ol>
      </div>
    </div>
  );
}
