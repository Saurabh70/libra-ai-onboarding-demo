import StepRow from "./StepRow.jsx";

export default function ExecutionFeed({ steps, currentStep, completed }) {
  return (
    <div className="space-y-2">
      {steps.map((step, i) => {
        const state =
          completed
            ? "done"
            : i < currentStep
            ? "done"
            : i === currentStep
            ? "running"
            : "pending";
        return <StepRow key={step.id} step={step} state={state} index={i} />;
      })}
    </div>
  );
}
