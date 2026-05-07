import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock } from "lucide-react";
import { timeline } from "../data/timeline.js";
import PriyaChat from "./PriyaChat.jsx";

export default function Timeline() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-1">
        <Clock size={14} className="text-accent" />
        <h3 className="font-semibold">Engagement autopilot · Day 1 → 30</h3>
      </div>
      <p className="text-sm text-muted mb-6">
        Click any node to see the actual message Libra would send.
      </p>

      {/* Horizontal timeline strip */}
      <div className="relative">
        <div className="absolute left-0 right-0 top-3 h-px bg-border" />
        <div className="grid grid-cols-6 gap-2 relative">
          {timeline.map((t) => {
            const active = openId === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setOpenId(active ? null : t.id)}
                className="flex flex-col items-center gap-2 group"
              >
                <span
                  className={`w-6 h-6 rounded-full border-2 transition-colors flex items-center justify-center ${
                    active
                      ? "border-accent bg-accent"
                      : "border-border bg-white group-hover:border-accent/60"
                  }`}
                />
                <div className="text-center">
                  <div className={`text-xs font-semibold ${active ? "text-accent" : ""}`}>Day {t.day}</div>
                  <div className="text-[10px] text-muted mono">{t.time}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expanded message */}
      <AnimatePresence mode="wait">
        {openId && (
          <motion.div
            key={openId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-6 border border-border rounded-lg p-5 bg-surface2"
          >
            {(() => {
              const t = timeline.find((x) => x.id === openId);
              if (!t) return null;
              return (
                <>
                  <div className="flex items-center gap-2 text-xs mb-3">
                    <span className="pill pill-accent">Day {t.day} · {t.time}</span>
                    <span className="mono text-muted">{t.channel}</span>
                  </div>
                  <h4 className="font-semibold">{t.title}</h4>
                  <div className="mt-3 px-4 py-3 rounded-md border border-border bg-white text-sm leading-relaxed">
                    {t.message}
                  </div>
                  {t.interactive && <PriyaChat />}
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
