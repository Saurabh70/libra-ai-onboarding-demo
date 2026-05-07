import { Play, RotateCcw } from "lucide-react";

const PRESET = "Onboard Priya Sharma, Software Engineer, joining May 12, reporting to Vikram";

export default function DemoInput({ value, onChange, onRun, onReset, running, completed }) {
  return (
    <div className="card p-5">
      <div className="text-xs text-muted mb-3 mono uppercase tracking-wider">HR command</div>
      <div className="flex items-start gap-3">
        <div className="w-7 h-7 rounded-md bg-accent/10 border border-accent/30 flex items-center justify-center mt-1 shrink-0">
          <span className="mono text-[10px] text-accent">HR</span>
        </div>
        <textarea
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={running}
          className="flex-1 bg-surface2 border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-accent/50 mono resize-none disabled:opacity-60"
          placeholder={PRESET}
        />
      </div>
      <div className="flex items-center justify-between mt-4">
        <div className="text-xs text-muted">
          {!running && !completed && "Plan: 9 actions across 7 tools · ~12s"}
          {running && <span className="text-accent">Agent running...</span>}
          {completed && <span className="text-accent">All actions completed.</span>}
        </div>
        <div className="flex items-center gap-2">
          {(running || completed) && (
            <button onClick={onReset} className="btn !py-1.5 !px-3 !text-xs">
              <RotateCcw size={12} />
              Reset
            </button>
          )}
          <button
            onClick={onRun}
            disabled={running}
            className="btn btn-primary !py-2 !px-4 !text-sm disabled:opacity-50"
          >
            <Play size={14} />
            {completed ? "Run again" : "Run"}
          </button>
        </div>
      </div>
    </div>
  );
}

export { PRESET };
