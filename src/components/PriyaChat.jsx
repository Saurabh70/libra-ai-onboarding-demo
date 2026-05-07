import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageSquare, Loader2, Check } from "lucide-react";
import { priyaInteraction } from "../data/timeline.js";

export default function PriyaChat() {
  const [phase, setPhase] = useState(-1); // -1 = nothing, 0..2 = libra steps revealed up to phase
  const [userSent, setUserSent] = useState(false);

  function startInteraction() {
    setUserSent(true);
    // reveal libra response steps with delays
    const delays = [600, 1300, 2100];
    delays.forEach((d, i) => setTimeout(() => setPhase(i), d));
  }

  return (
    <div className="border border-border rounded-lg p-4 bg-surface2/60 mt-3">
      <div className="text-[11px] text-muted mono uppercase tracking-wider mb-3">Interactive · Day 1, 5:00 PM</div>

      {/* Libra prompt */}
      <Bubble side="left" who="Libra · agent">
        How was your first day? Anything blocking you for tomorrow?
      </Bubble>

      {/* User reply trigger */}
      {!userSent ? (
        <button onClick={startInteraction} className="btn mt-3 !py-1.5 !px-3 !text-xs">
          <MessageSquare size={12} />
          Send as Priya: "I can't access GitHub"
          <ArrowRight size={12} />
        </button>
      ) : (
        <Bubble side="right" who="Priya">
          {priyaInteraction.user}
        </Bubble>
      )}

      {/* Libra tool-calling response */}
      <AnimatePresence>
        {phase >= 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-3 ml-4 border-l-2 border-accent/40 pl-4 space-y-2"
          >
            {priyaInteraction.steps.slice(0, phase + 1).map((s, i) => (
              <ToolStep key={i} step={s} done={i < phase || phase === 2} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Bubble({ side, who, children }) {
  const right = side === "right";
  return (
    <div className={`flex ${right ? "justify-end" : "justify-start"} mt-2`}>
      <div className={`max-w-[80%] ${right ? "items-end" : "items-start"} flex flex-col`}>
        <span className="text-[10px] text-muted mono mb-1">{who}</span>
        <div
          className={`px-3 py-2 rounded-lg text-sm ${
            right ? "bg-accent text-white border border-accent" : "bg-surface border border-border"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function ToolStep({ step, done }) {
  if (step.kind === "reply") {
    return (
      <div className="pt-1">
        <div className="text-[10px] text-muted mono mb-1 flex items-center gap-1">
          <Check size={10} className="text-success" /> reply to Priya
        </div>
        <div className="px-3 py-2 rounded-lg text-sm bg-surface border border-border max-w-[90%]">
          {step.message}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 text-xs">
      {done ? (
        <Check size={12} className="text-success shrink-0" />
      ) : (
        <Loader2 size={12} className="text-accent animate-spin shrink-0" />
      )}
      <span className="mono text-muted">{step.tool}.{step.label}</span>
      <span className="text-muted">·</span>
      <span className="mono text-text/80 truncate">{step.input}</span>
      <span className="text-muted">→</span>
      <span className="text-text/90 truncate">{step.output}</span>
    </div>
  );
}
