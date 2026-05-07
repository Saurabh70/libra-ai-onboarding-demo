import { motion, AnimatePresence } from "framer-motion";
import { Database, FileText, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ragRetrievals } from "../data/rag.js";

export default function RagPanel({ currentStep, started }) {
  const visible = ragRetrievals.filter((r) =>
    started ? r.stepId <= currentStep + 1 : false
  );

  return (
    <aside className="card p-5 sticky top-20">
      <div className="flex items-center gap-2 mb-4">
        <Database size={14} className="text-accent" />
        <span className="text-sm font-medium">RAG retrievals</span>
        <span className="ml-auto pill pill-accent">{visible.length} / {ragRetrievals.length}</span>
      </div>

      {!started && (
        <p className="text-xs text-muted leading-relaxed">
          When you run the agent, retrievals from your company's knowledge base will appear here in sync with each step.
        </p>
      )}

      <Link
        to="/knowledge"
        className="mt-1 mb-3 inline-flex items-center gap-1.5 text-[11px] text-accent hover:underline"
      >
        Walk through the knowledge base
        <ArrowUpRight size={11} />
      </Link>

      <div className="space-y-3">
        <AnimatePresence>
          {visible.map((r) => (
            <motion.div
              key={r.source}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="border border-border rounded-md p-3 bg-surface2"
            >
              <div className="flex items-start gap-2">
                <FileText size={12} className="text-muted mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono text-[11px] text-text/80 truncate">{r.source}</span>
                    <span className="mono text-[10px] text-success shrink-0">
                      {r.score.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-xs text-text mt-1.5">{r.summary}</div>
                  <div className="text-[11px] text-muted mt-1.5 leading-relaxed">{r.snippet}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </aside>
  );
}
