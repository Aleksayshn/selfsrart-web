"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  isCompleteAnswers,
  loadAnswers,
} from "@/src/entities/onboarding/model/storage";
import type { CompleteAnswers } from "@/src/entities/onboarding/model/types";
import { generatePlan, type GeneratedPlan } from "@/src/entities/plan/model/rule-engine";
import { Container } from "@/src/shared/ui/container";
import { CTAButton } from "@/src/shared/ui/cta-button";
import { RecommendationCard } from "./recommendation-card";
import { StepList } from "./step-list";

export function PlanSummary() {
  const [answers, setAnswers] = useState<CompleteAnswers | null>(null);
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const storedAnswers = loadAnswers();

      if (isCompleteAnswers(storedAnswers)) {
        setAnswers(storedAnswers);
        setPlan(generatePlan(storedAnswers));
      }

      setLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  if (!loaded) {
    return (
      <main className="min-h-screen bg-slate-50">
        <Container className="py-16">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-base text-slate-700">
            Loading your plan…
          </div>
        </Container>
      </main>
    );
  }

  if (!answers || !plan) {
    return (
      <main className="min-h-screen bg-slate-50">
        <PlanHeader />
        <Container className="py-12">
          <div className="mx-auto max-w-[640px] rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/70">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
              Answer 5 quick questions first.
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-700">
              Your plan is created from your answers. No typing needed.
            </p>
            <div className="mt-8">
              <CTAButton href="/onboarding">Get my setup plan</CTAButton>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <PlanHeader />
      <Container className="py-10 md:py-14">
        <div className="mx-auto max-w-[900px]">
          <div className="mb-8">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
              Your Irish business setup plan
            </h1>
            <p className="mt-3 text-lg leading-8 text-slate-700">
              This plan is based on your answers.
            </p>
          </div>

          <div className="space-y-8">
            <RecommendationCard plan={plan} />
            <StepList steps={plan.steps} />

            {plan.notes.length > 0 ? (
              <section aria-labelledby="notes-heading">
                <h2
                  className="mb-4 text-2xl font-semibold tracking-tight text-slate-950"
                  id="notes-heading"
                >
                  Notes
                </h2>
                <div className="grid gap-3">
                  {plan.notes.map((note) => (
                    <div
                      className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-base leading-7 text-amber-950"
                      key={note}
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            <section aria-label="Plan actions" className="rounded-2xl bg-white p-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <CTAButton fullWidthOnMobile href="#plan-steps">
                  Start this plan
                </CTAButton>
                <CTAButton fullWidthOnMobile href="/onboarding" variant="secondary">
                  Edit answers
                </CTAButton>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </main>
  );
}

function PlanHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex min-h-[72px] items-center justify-between gap-4">
        <Link
          className="rounded-lg text-base font-semibold text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
          href="/"
        >
          SelfStart Ireland
        </Link>
        <a
          className="hidden rounded-lg text-sm font-semibold text-emerald-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 sm:inline-flex"
          href="/onboarding"
        >
          Edit answers
        </a>
      </Container>
    </header>
  );
}
