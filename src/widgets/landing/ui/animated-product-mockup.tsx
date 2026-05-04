"use client";

import { useEffect, useMemo, useState } from "react";
import { Icon } from "./icon";

const screens = [
  {
    title: "Answer questions",
    text: "Tell us your work type, income, and residency.",
    rows: [
      ["Work type", "Freelancer"],
      ["Income", "Under €40k"],
      ["Residency", "Ireland"],
    ],
  },
  {
    title: "Get recommendation",
    text: "SelfStart maps your answers to Irish rules.",
    rows: [
      ["Structure", "Sole Trader"],
      ["VAT", "Not required yet"],
      ["Next step", "Register with Revenue"],
    ],
  },
  {
    title: "Follow your plan",
    text: "One clear checklist, ordered by priority.",
    rows: [
      ["1", "Confirm tax residency"],
      ["2", "Register self-employed"],
      ["3", "Create invoice template"],
      ["4", "Set Form 11 reminder"],
    ],
  },
];

export function AnimatedProductMockup() {
  const [activeScreen, setActiveScreen] = useState(0);
  const [paused, setPaused] = useState(false);

  const progressScale = useMemo(() => (activeScreen + 1) / screens.length, [activeScreen]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (paused || reduceMotion) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveScreen((current) => (current + 1) % screens.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <aside
      aria-label="Animated SelfStart app preview"
      className="relative mx-auto w-full min-w-0 max-w-[calc(100vw-32px)] sm:max-w-[360px] lg:max-w-[380px]"
      onBlurCapture={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-emerald-200/45 to-sky-200/40 blur-2xl" />

      <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-300/70">
        <div className="mx-auto mb-3 h-1.5 w-20 rounded-full bg-slate-200" />

        <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-slate-50">
          <div className="border-b border-slate-200 bg-white px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[13px] font-semibold text-slate-700">selfstart.ie</span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[13px] font-semibold text-emerald-800">
                Plan preview
              </span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full origin-left rounded-full bg-emerald-500 transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{ transform: `scaleX(${progressScale})` }}
              />
            </div>
          </div>

          <div className="relative min-h-[372px] bg-white p-5 sm:min-h-[360px]">
            {screens.map((item, index) => (
              <div
                aria-hidden={index !== activeScreen}
                className={`absolute inset-5 transition duration-500 ease-out motion-reduce:transition-none ${
                  index === activeScreen
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-4 opacity-0"
                }`}
                key={item.title}
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Icon className="h-5 w-5" name={index === 0 ? "document" : index === 1 ? "sparkles" : "check"} />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                  {item.title}
                </h2>
                <p className="mt-2 text-base leading-7 text-slate-700">{item.text}</p>

                <div className="mt-6 space-y-3">
                  {item.rows.map(([label, value], rowIndex) => (
                    <div
                      className={`flex min-h-12 items-center justify-between gap-3 rounded-2xl border bg-white px-3 py-3 text-sm shadow-sm shadow-slate-200/50 transition duration-300 ease-out motion-reduce:transition-none sm:px-4 ${
                        rowIndex === 0
                          ? "scale-[1.01] border-emerald-200"
                          : "border-slate-200"
                      }`}
                      key={`${item.title}-${label}`}
                      style={{ transitionDelay: `${rowIndex * 55}ms` }}
                    >
                      <span className="shrink-0 font-medium text-slate-700">{label}</span>
                      <span className="text-right font-semibold text-slate-950">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 pt-4">
          {screens.map((item, index) => (
            <button
              aria-label={`Show ${item.title} screen`}
              aria-pressed={activeScreen === index}
              className={`h-3 min-h-11 w-8 rounded-full transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 ${
                activeScreen === index ? "bg-emerald-600" : "bg-slate-200 hover:bg-slate-300"
              }`}
              key={item.title}
              onClick={() => setActiveScreen(index)}
              type="button"
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
