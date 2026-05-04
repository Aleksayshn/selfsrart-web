import type { PlanStep } from "@/src/entities/plan/model/rule-engine";

type StepItemProps = {
  index: number;
  step: PlanStep;
};

export function StepItem({ index, step }: StepItemProps) {
  const isNext = index === 0;

  return (
    <li
      className={`grid gap-4 rounded-2xl border bg-white p-5 sm:grid-cols-[48px_1fr_auto] sm:items-start ${
        isNext ? "border-emerald-300 shadow-lg shadow-emerald-900/10" : "border-slate-200"
      }`}
    >
      <span
        className={`flex h-12 w-12 items-center justify-center rounded-full text-base font-semibold ${
          isNext ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700"
        }`}
      >
        {index + 1}
      </span>
      <div>
        <h3 className="text-lg font-semibold tracking-tight text-slate-950">{step.title}</h3>
        <p className="mt-2 text-base leading-7 text-slate-700">{step.description}</p>
      </div>
      <span
        className={`inline-flex min-h-8 items-center justify-center self-start rounded-full px-3 text-sm font-semibold ${
          isNext ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"
        }`}
      >
        {isNext ? "Next" : "Pending"}
      </span>
    </li>
  );
}
