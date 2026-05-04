"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { onboardingQuestions } from "@/src/entities/onboarding/model/questions";
import {
  isCompleteAnswers,
  loadAnswers,
  saveAnswers,
} from "@/src/entities/onboarding/model/storage";
import type { Answers } from "@/src/entities/onboarding/model/types";
import { Container } from "@/src/shared/ui/container";
import { QuestionCard } from "./question-card";

const totalSteps = onboardingQuestions.length;

export function OnboardingFlow() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>({});
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState<"back" | "forward">("forward");
  const [loaded, setLoaded] = useState(false);

  const question = onboardingQuestions[currentStep];
  const selectedValue = answers[question.key];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const storedAnswers = loadAnswers();
      setAnswers(storedAnswers);
      setLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loaded) {
      saveAnswers(answers);
    }
  }, [answers, loaded]);

  const completedCount = useMemo(
    () => onboardingQuestions.filter((item) => Boolean(answers[item.key])).length,
    [answers],
  );

  function handleSelect(value: string) {
    setAnswers((current) => ({
      ...current,
      [question.key]: value,
    }));
  }

  function handleBack() {
    setDirection("back");
    setCurrentStep((step) => Math.max(0, step - 1));
  }

  function handleContinue() {
    if (!selectedValue) {
      return;
    }

    if (currentStep === totalSteps - 1) {
      const nextAnswers = {
        ...answers,
        [question.key]: selectedValue,
      };

      saveAnswers(nextAnswers);

      if (isCompleteAnswers(nextAnswers)) {
        router.push("/plan");
      }

      return;
    }

    setDirection("forward");
    setCurrentStep((step) => Math.min(totalSteps - 1, step + 1));
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <Container className="flex min-h-[72px] items-center justify-between gap-4">
          <Link
            className="rounded-lg text-base font-semibold text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
            href="/"
          >
            SelfStart Ireland
          </Link>
          <span className="hidden text-sm font-medium text-slate-700 sm:block">
            {completedCount} of {totalSteps} answered
          </span>
        </Container>
      </header>

      <Container className="flex min-h-[calc(100vh-72px)] items-center justify-center py-10">
        <div className="w-full max-w-[640px]">
          <QuestionCard
            direction={direction}
            key={question.key}
            onSelect={handleSelect}
            question={question}
            selectedValue={selectedValue}
            stepIndex={currentStep}
            totalSteps={totalSteps}
          />

          <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            {currentStep > 0 ? (
              <button
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-800 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 motion-reduce:transform-none"
                onClick={handleBack}
                type="button"
              >
                Back
              </button>
            ) : (
              <span />
            )}

            <button
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-base font-semibold text-white shadow-sm shadow-emerald-900/10 transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-900/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 active:translate-y-0 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 disabled:shadow-none disabled:hover:translate-y-0 motion-reduce:transform-none"
              disabled={!selectedValue}
              onClick={handleContinue}
              type="button"
            >
              {currentStep === totalSteps - 1 ? "Get my plan" : "Continue"}
            </button>
          </div>
        </div>
      </Container>
    </main>
  );
}
