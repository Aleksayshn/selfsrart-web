import type { Question } from "@/src/entities/onboarding/model/types";
import { OptionCard } from "./option-card";
import { ProgressBar } from "./progress-bar";

type QuestionCardProps = {
  direction: "back" | "forward";
  onSelect: (value: string) => void;
  question: Question;
  selectedValue?: string;
  stepIndex: number;
  totalSteps: number;
};

export function QuestionCard({
  direction,
  onSelect,
  question,
  selectedValue,
  stepIndex,
  totalSteps,
}: QuestionCardProps) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70 sm:p-8 motion-safe:animate-[question-enter_420ms_cubic-bezier(0.22,1,0.36,1)] ${
        direction === "back" ? "motion-safe:[--question-y:-12px]" : "motion-safe:[--question-y:12px]"
      }`}
    >
      <ProgressBar currentStep={stepIndex + 1} totalSteps={totalSteps} />

      <div className="mt-8">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-950">
          {question.title}
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-700">{question.helper}</p>
      </div>

      <div className="mt-8 grid gap-3">
        {question.options.map((option) => (
          <OptionCard
            key={option.value}
            label={option.label}
            onSelect={() => onSelect(option.value)}
            selected={selectedValue === option.value}
          />
        ))}
      </div>
    </div>
  );
}
