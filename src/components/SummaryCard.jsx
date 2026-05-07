import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function SummaryCard({ actions, tools, seconds }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card p-6 border-accent/40 bg-accent/5"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center">
          <CheckCircle2 size={18} className="text-accent" />
        </div>
        <div>
          <div className="text-base font-semibold">Onboarding setup complete.</div>
          <div className="text-sm text-muted">
            <span className="mono text-accent">{actions}</span> actions ·{" "}
            <span className="mono text-accent">{tools}</span> tools ·{" "}
            <span className="mono text-accent">{seconds}s</span>
          </div>
        </div>
      </div>
      <div className="mt-4 text-sm text-muted leading-relaxed">
        Engagement autopilot is now active. Libra will check in with Priya on Day 1, 3, 7, 14 and 30,
        nudge her manager when needed, and alert HR on any risk signals.
      </div>
    </motion.div>
  );
}
