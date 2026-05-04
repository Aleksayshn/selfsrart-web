type TestimonialCardProps = {
  initials: string;
  name: string;
  quote: string;
  role: string;
};

export function TestimonialCard({ initials, name, quote, role }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
      <blockquote className="flex-1 text-base leading-7 text-slate-800">“{quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-800">
          {initials}
        </span>
        <span>
          <span className="block text-base font-semibold text-slate-950">{name}</span>
          <span className="block text-sm text-slate-700">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
