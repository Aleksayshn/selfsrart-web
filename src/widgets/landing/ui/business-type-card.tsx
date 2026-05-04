import type { businessTypes } from "../model/content";
import { Icon } from "./icon";

type BusinessType = (typeof businessTypes)[number];

type BusinessTypeCardProps = {
  item: BusinessType;
};

export function BusinessTypeCard({ item }: BusinessTypeCardProps) {
  return (
    <article className="flex h-full min-h-[260px] flex-col rounded-2xl border border-slate-200 bg-white p-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
        <Icon className="h-5 w-5" name={item.icon} />
      </span>
      <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
      <p className="mt-3 flex-1 text-base leading-7 text-slate-700">{item.text}</p>
      <a
        className="mt-6 inline-flex min-h-11 items-center rounded-lg text-base font-semibold text-emerald-700 transition hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
        href="#example-result"
      >
        Explore path →
      </a>
    </article>
  );
}
