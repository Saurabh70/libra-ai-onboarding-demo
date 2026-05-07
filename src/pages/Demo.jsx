import { useEffect, useRef, useState } from "react";
import DemoInput, { PRESET } from "../components/DemoInput.jsx";
import ExecutionFeed from "../components/ExecutionFeed.jsx";
import RagPanel from "../components/RagPanel.jsx";
import SummaryCard from "../components/SummaryCard.jsx";
import Timeline from "../components/Timeline.jsx";
import Dashboard from "../components/Dashboard.jsx";
import { steps } from "../data/steps.js";

export default function Demo() {
  const [command, setCommand] = useState(PRESET);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [elapsed, setElapsed] = useState(0);
  const timersRef = useRef([]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  function clearTimers() {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }

  function reset() {
    clearTimers();
    setRunning(false);
    setCompleted(false);
    setCurrentStep(-1);
    setElapsed(0);
  }

  function run() {
    reset();
    setRunning(true);
    setCurrentStep(0);

    let cumulative = 0;
    const gap = 350; // ms between steps
    const start = Date.now();

    steps.forEach((s, i) => {
      cumulative += s.duration + gap;
      const t = setTimeout(() => {
        if (i < steps.length - 1) {
          setCurrentStep(i + 1);
        } else {
          // last step done
          setCurrentStep(steps.length);
          setRunning(false);
          setCompleted(true);
          setElapsed(((Date.now() - start) / 1000).toFixed(1));
        }
      }, cumulative);
      timersRef.current.push(t);
    });
  }

  const totalToolsUsed = new Set(steps.map((s) => s.tool)).size;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <span className="pill mb-3">Live demo</span>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3">Onboard a new joiner.</h1>
        <p className="text-muted mt-2 max-w-2xl">
          One sentence in. Watch the agent plan, retrieve, and execute across 7 tools — then continue running engagement on autopilot for 30 days.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <DemoInput
            value={command}
            onChange={setCommand}
            onRun={run}
            onReset={reset}
            running={running}
            completed={completed}
          />

          {(running || completed) && (
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs text-muted mono uppercase tracking-wider">Execution feed</div>
                <div className="text-xs text-muted">
                  {running && (
                    <span className="mono">
                      Step {Math.min(currentStep + 1, steps.length)} / {steps.length}
                    </span>
                  )}
                  {completed && <span className="text-accent mono">{elapsed}s</span>}
                </div>
              </div>
              <ExecutionFeed
                steps={steps}
                currentStep={currentStep}
                completed={completed}
              />
            </div>
          )}

          {completed && (
            <SummaryCard actions={steps.length} tools={totalToolsUsed} seconds={elapsed} />
          )}

          {completed && <Timeline />}
          {completed && <Dashboard />}
        </div>

        <div className="col-span-12 lg:col-span-4">
          <RagPanel currentStep={currentStep} started={running || completed} />
        </div>
      </div>
    </div>
  );
}
