type ProgressBarProps = {
  currentStep: number;
  totalSteps: number;
};

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div aria-label={`Step ${currentStep} of ${totalSteps}`} className="space-y-3">
      <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
        <span>
          Step {currentStep} of {totalSteps}
        </span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-emerald-600 transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{
            transform: `translateX(${progress - 100}%)`,
          }}
        />
      </div>
    </div>
  );
}
