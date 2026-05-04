type StepCardProps = {
  index: number;
  text: string;
  title: string;
};

export function StepCard({ index, text, title }: StepCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
      <span className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-sm font-semibold text-emerald-800">
        {index}
      </span>
      <h3 className="text-xl font-semibold tracking-tight text-slate-950">{title}</h3>
      <p className="mt-3 text-base leading-7 text-slate-700">{text}</p>
    </article>
  );
}
