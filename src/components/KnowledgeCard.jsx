import KnowledgeIcon from "./KnowledgeIcon.jsx";

const statusMap = {
  fresh: { pill: "pill-success", label: "Indexed" },
  live: { pill: "pill-accent", label: "Live · auto-refresh" },
  stale: { pill: "pill-accent", label: "Re-index due" },
};

export default function KnowledgeCard({ doc }) {
  const s = statusMap[doc.status] || statusMap.fresh;
  return (
    <div className="card card-hover p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-md border border-border bg-surface2 flex items-center justify-center shrink-0">
            <KnowledgeIcon name={doc.icon} className="text-text" />
          </div>
          <div className="min-w-0">
            <div className="mono text-sm font-medium text-text truncate">{doc.name}</div>
            <div className="text-xs text-muted mt-0.5">{doc.summary}</div>
          </div>
        </div>
        <span className={`pill ${s.pill} shrink-0`}>{s.label}</span>
      </div>

      <div className="mt-4 px-3 py-2.5 rounded-md bg-surface2 border border-border text-[12px] leading-relaxed text-muted">
        {doc.snippet}
      </div>

      <div className="mt-4 flex items-center gap-4 text-[11px] text-muted mono">
        <span>{doc.chunks} chunks</span>
        <span>·</span>
        <span>indexed {doc.lastIndexed}</span>
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <div className="text-[10px] text-muted mono uppercase tracking-wider mb-1.5">Drives</div>
        <div className="flex flex-wrap gap-1.5">
          {doc.usedFor.map((u) => (
            <span key={u} className="text-[11px] px-2 py-0.5 rounded border border-border bg-surface text-text/80">
              {u}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
