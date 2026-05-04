type OptionCardProps = {
  label: string;
  onSelect: () => void;
  selected: boolean;
};

export function OptionCard({ label, onSelect, selected }: OptionCardProps) {
  return (
    <button
      aria-pressed={selected}
      className={`min-h-14 rounded-2xl border p-4 text-left text-base font-semibold transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
        selected
          ? "border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm shadow-emerald-900/10"
          : "border-slate-200 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-slate-950 hover:shadow-md hover:shadow-slate-200/60 motion-reduce:transform-none"
      }`}
      onClick={onSelect}
      type="button"
    >
      {label}
    </button>
  );
}
