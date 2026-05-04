import { Container } from "@/src/shared/ui/container";
import { Reveal } from "@/src/shared/ui/reveal";
import { sources } from "../model/content";

export function TrustStrip() {
  return (
    <section
      aria-labelledby="sources-heading"
      className="border-y border-slate-200 bg-white"
      id="sources"
    >
      <Container className="flex flex-col gap-4 py-5 md:flex-row md:items-center">
        <Reveal>
          <h2
            className="text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-700"
            id="sources-heading"
          >
            Sourced from
          </h2>
        </Reveal>
        <div className="flex flex-wrap gap-2 md:ml-3">
          {sources.map((source, index) => (
            <Reveal delay={index * 80} key={source} y={12}>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800">
                {source}
              </span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
