import type { PlanStep } from "@/src/entities/plan/model/rule-engine";
import { StepItem } from "./step-item";

type StepListProps = {
  steps: PlanStep[];
};

export function StepList({ steps }: StepListProps) {
  return (
    <section aria-labelledby="steps-heading" id="plan-steps">
      <div className="mb-5">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950" id="steps-heading">
          Your next steps
        </h2>
        <p className="mt-2 text-base leading-7 text-slate-700">
          Start with the first item. The rest can wait.
        </p>
      </div>
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <StepItem index={index} key={step.id} step={step} />
        ))}
      </ol>
    </section>
  );
}
