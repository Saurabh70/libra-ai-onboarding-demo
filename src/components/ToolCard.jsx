import ToolIcon from "./ToolIcon.jsx";

export default function ToolCard({ tool }) {
  return (
    <div className="card card-hover p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md border border-border bg-surface2 flex items-center justify-center">
            <ToolIcon name={tool.icon} size={16} className="text-text" />
          </div>
          <div>
            <div className="font-semibold leading-tight">{tool.name}</div>
            <div className="text-[11px] text-muted mono mt-0.5">{tool.vendor}</div>
          </div>
        </div>
        <span className="pill pill-success">
          <span className="w-1.5 h-1.5 rounded-full bg-success" />
          Connected
        </span>
      </div>

      <div className="mt-5 text-[11px] text-muted mono uppercase tracking-wider mb-2">
        Capabilities
      </div>
      <ul className="space-y-1">
        {tool.capabilities.map((c) => (
          <li key={c} className="mono text-xs text-text/90 flex items-center gap-2">
            <span className="text-muted">→</span>
            {c}
          </li>
        ))}
      </ul>

      <div className="mt-5 pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted">
        <span>Last used</span>
        <span className="mono">{tool.lastUsed}</span>
      </div>
    </div>
  );
}
