import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, ChevronDown } from "lucide-react";
import ToolIcon from "./ToolIcon.jsx";

function ResultBlock({ result }) {
  return (
    <div className="mt-3 ml-11 mono text-xs text-muted space-y-1.5 border-l border-border pl-4">
      {Object.entries(result).map(([k, v]) => (
        <div key={k} className="flex gap-3">
          <span className="text-muted/70 w-32 shrink-0">{k}:</span>
          <span className="text-text/90 break-all">
            {Array.isArray(v)
              ? v.map((item, i) =>
                  typeof item === "object" ? (
                    <div key={i} className="block">
                      <span className="text-accent/80">{item.title}</span>
                      <span className="text-muted"> · {item.when}</span>
                    </div>
                  ) : (
                    <span key={i} className="inline-block mr-2 mb-1 px-1.5 py-0.5 rounded border border-border bg-surface2">
                      {item}
                    </span>
                  )
                )
              : String(v)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function StepRow({ step, state, index }) {
  // state: 'pending' | 'running' | 'done'
  const [open, setOpen] = useState(false);
  const isRunning = state === "running";
  const isDone = state === "done";
  const isPending = state === "pending";

  return (
    <motion.div
      layout
      className={`py-4 px-4 rounded-lg border transition-colors ${
        isRunning
          ? "border-accent/40 bg-accent/5"
          : isDone
          ? "border-success/30 bg-success/5"
          : "border-border bg-surface3"
      }`}
    >
      <div className="flex items-center gap-3">
        {/* status indicator */}
        <div
          className="w-7 h-7 rounded-full border flex items-center justify-center shrink-0"
          style={{
            borderColor: isDone ? "rgba(22,163,74,0.4)" : isRunning ? "rgba(234,88,12,0.4)" : "#e4e4e7",
            background: isDone ? "rgba(22,163,74,0.1)" : isRunning ? "rgba(234,88,12,0.10)" : "transparent",
          }}
        >
          {isDone && <Check size={14} className="text-success" />}
          {isRunning && <Loader2 size={14} className="text-accent animate-spin" />}
          {isPending && <span className="mono text-[10px] text-muted">{String(index + 1).padStart(2, "0")}</span>}
        </div>

        {/* tool */}
        <div className="flex items-center gap-2 w-44 shrink-0">
          <div className="w-7 h-7 rounded-md border border-border bg-surface2 flex items-center justify-center">
            <ToolIcon name={step.icon} className="text-muted" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium">{step.tool}</span>
            <span className="text-[10px] text-muted mono">{step.vendor}</span>
          </div>
        </div>

        {/* action */}
        <div className="flex-1 text-sm">
          <span className={isPending ? "text-muted" : "text-text"}>{step.action}</span>
        </div>

        {/* expand toggle */}
        {isDone && (
          <button
            onClick={() => setOpen((o) => !o)}
            className="text-xs text-muted hover:text-text flex items-center gap-1"
          >
            {open ? "Hide" : "Details"}
            <ChevronDown
              size={12}
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isDone && open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            <ResultBlock result={step.result} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
