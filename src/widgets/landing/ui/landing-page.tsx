import { Container } from "@/src/shared/ui/container";
import { CTAButton } from "@/src/shared/ui/cta-button";
import { Reveal } from "@/src/shared/ui/reveal";
import { Section } from "@/src/shared/ui/section";
import {
  businessTypes,
  exampleSteps,
  miniExampleItems,
  primaryCta,
  setupItems,
  steps,
  testimonials,
} from "../model/content";
import { AnimatedChecklist } from "./animated-checklist";
import { AnimatedProductMockup } from "./animated-product-mockup";
import { BusinessTypeCard } from "./business-type-card";
import { FinalCTA } from "./final-cta";
import { Footer } from "./footer";
import { Header } from "./header";
import { Icon } from "./icon";
import { StepCard } from "./step-card";
import { TestimonialCard } from "./testimonial-card";
import { TrustStrip } from "./trust-strip";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" id="top">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <MiniProductExample />
        <HowItWorks />
        <WhatYouGet />
        <BusinessTypes />
        <WhySelfStart />
        <ExampleResult />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-50/70 via-white to-white" />
      <Container className="relative grid items-center gap-12 pt-12 pb-16 md:pt-16 md:pb-20 lg:grid-cols-2 lg:gap-16 lg:pt-20 lg:pb-24">
        <div className="min-w-0">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-100/80 px-3 py-2 text-[13px] font-semibold text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            For Irish sole traders and first-time founders
          </p>
          <h1 className="max-w-3xl break-words text-3xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.25rem]">
            Get your personalised Irish business setup plan.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-700 sm:text-lg">
            Answer a few quick questions about your work and income. We’ll recommend
            sole trader or limited company and guide you through Revenue and VAT registration.
          </p>

          <div className="mt-8">
            <CTAButton className="group gap-2" fullWidthOnMobile href="/onboarding">
              {primaryCta}
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                →
              </span>
            </CTAButton>
            <div className="mt-3 flex flex-col gap-2 text-sm font-medium text-slate-700 sm:flex-row sm:items-center sm:gap-3">
              <span>Takes 5 minutes</span>
              <a
                className="inline-flex min-h-11 items-center rounded-lg text-emerald-700 underline underline-offset-4 transition hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
                href="#how-it-works"
              >
                See how it works
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-700">
            {["Built for Irish rules", "Source-backed steps", "No tax jargon"].map((item) => (
              <div className="flex items-center gap-2" key={item}>
                <Icon className="h-4 w-4 text-emerald-600" name="check" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <AnimatedProductMockup />
      </Container>
    </section>
  );
}

function MiniProductExample() {
  return (
    <Section className="bg-slate-50" id="mini-example">
      <Container>
        <Reveal className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60 sm:p-8">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-emerald-700">
                Mini example
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
                Mini example · Irish sole trader
              </h2>
            </div>
            <span className="inline-flex min-h-11 items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 text-sm font-semibold text-emerald-800">
              Source-backed
            </span>
          </div>

          <div className="mt-6 space-y-5">
            {miniExampleItems.map((item) => (
              <div className="flex gap-4" key={item.title}>
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <Icon className="h-4 w-4" name="check" />
                </span>
                <p className="text-base leading-7 text-slate-800">
                  <span className="font-semibold text-slate-950">{item.title}</span> —{" "}
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </Container>
    </Section>
  );
}

function HowItWorks() {
  return (
    <Section className="bg-white" id="how-it-works" labelledBy="how-heading">
      <Container>
        <Reveal className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl" id="how-heading">
            From uncertain to set up, in three calm steps.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal className="h-full" delay={index * 80} key={step.title}>
              <StepCard index={index + 1} text={step.text} title={step.title} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function WhatYouGet() {
  return (
    <Section className="bg-slate-50" labelledBy="what-heading">
      <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl" id="what-heading">
            A complete picture of your Irish setup — without the spreadsheets.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            Each item in your plan links back to the rule it came from, so you always know
            why something applies to you.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60 sm:p-8">
            <AnimatedChecklist items={setupItems} />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

function BusinessTypes() {
  return (
    <Section className="bg-white" id="business-types" labelledBy="business-heading">
      <Container>
        <Reveal className="max-w-3xl">
          <h2
            className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl"
            id="business-heading"
          >
            Sole trader, limited company, or still deciding.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {businessTypes.map((item, index) => (
            <Reveal className="h-full" delay={index * 80} key={item.title}>
              <BusinessTypeCard item={item} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function WhySelfStart() {
  return (
    <Section className="bg-slate-50" id="why-selfstart" labelledBy="why-heading">
      <Container>
        <Reveal className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl" id="why-heading">
            Real people, real plans, sourced from Irish authorities.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Reveal className="h-full" delay={index * 100} key={testimonial.name} y={12}>
              <TestimonialCard
                initials={testimonial.initials}
                name={testimonial.name}
                quote={testimonial.quote}
                role={testimonial.role}
              />
            </Reveal>
          ))}

          <Reveal className="h-full" delay={300} y={12}>
          <article className="flex h-full flex-col rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-700">
              <Icon className="h-5 w-5" name="shield" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">
              Our rule engine
            </h3>
            <p className="mt-3 flex-1 text-base leading-7 text-slate-800">
              Recommendations come from a maintained Irish ruleset — VAT thresholds,
              residency, CRO timelines — not free-text generation. Every step links back
              to its source.
            </p>
            <a
              className="mt-6 inline-flex min-h-11 items-center rounded-lg text-base font-semibold text-emerald-800 transition hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
              href="#sources"
            >
              See sources →
            </a>
          </article>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function ExampleResult() {
  return (
    <Section className="bg-white" id="example-result" labelledBy="example-heading">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl" id="example-heading">
            Here’s what a finished plan looks like.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-700">
            A real-world setup for a freelance designer earning under the VAT threshold.
            Clean, ordered, and explained.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-3xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70 sm:p-8">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
              Setup plan · Sole Trader
            </h3>
            <span className="inline-flex min-h-11 items-center self-start rounded-full border border-emerald-200 bg-emerald-50 px-3 text-sm font-semibold text-emerald-800 sm:self-auto">
              Complete
            </span>
          </div>

          <ol className="mt-7 space-y-6">
            {exampleSteps.map((step, index) => (
              <li className="grid gap-4 sm:grid-cols-[44px_1fr]" key={step.title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-base font-semibold text-white">
                  {index + 1}
                </span>
                <span className="border-b border-slate-100 pb-6 last:border-b-0">
                  <span className="block text-lg font-semibold text-slate-950">{step.title}</span>
                  <span className="mt-1 block text-base leading-7 text-slate-700">
                    {step.detail}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        </Reveal>
      </Container>
    </Section>
  );
}
