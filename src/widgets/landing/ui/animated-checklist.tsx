"use client";

import { Reveal } from "@/src/shared/ui/reveal";
import { Icon } from "./icon";

type AnimatedChecklistProps = {
  items: string[];
};

export function AnimatedChecklist({ items }: AnimatedChecklistProps) {
  return (
    <ul className="space-y-5">
      {items.map((item, index) => (
        <Reveal
          as="li"
          className="group flex gap-4 text-base leading-7 text-slate-800"
          delay={index * 80}
          key={item}
          y={14}
        >
          <span className="mt-0.5 flex h-7 w-7 shrink-0 scale-90 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition duration-500 ease-out group-[.reveal-motion-visible]:scale-100 motion-reduce:transition-none">
            <Icon className="h-4 w-4" name="check" />
          </span>
          <span>{item}</span>
        </Reveal>
      ))}
    </ul>
  );
}
