import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  labelledBy?: string;
};

export function Section({ children, id, className = "", labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-12 md:py-16 lg:py-[88px] ${className}`}
    >
      {children}
    </section>
  );
}
