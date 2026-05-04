import { Icon } from "./icon";

export function ProductPreviewCard() {
  return (
    <aside aria-label="Example SelfStart setup plan preview" className="relative">
      <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-tr from-emerald-200/45 to-sky-200/40 blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="ml-3 text-[13px] font-medium text-slate-600">selfstart.ie/plan</span>
        </div>

        <div className="space-y-4 p-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="text-[13px] font-medium text-slate-700">Step 2 of 5</span>
              <span className="text-[13px] font-semibold text-emerald-700">Quick questions</span>
            </div>
            <h2 className="mb-3 text-base font-semibold text-slate-950">
              What type of work are you starting?
            </h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {["Freelance services", "Online sales", "Consulting", "Not sure yet"].map(
                (answer) => (
                  <span
                    className={`flex min-h-11 items-center justify-between rounded-xl border px-3 py-2 text-sm font-medium ${
                      answer === "Freelance services"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 text-slate-700"
                    }`}
                    key={answer}
                  >
                    {answer}
                    {answer === "Freelance services" ? (
                      <Icon className="h-4 w-4 text-emerald-700" name="check" />
                    ) : null}
                  </span>
                ),
              )}
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-2/5 rounded-full bg-emerald-500" />
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="mb-2 flex items-center gap-2 text-[13px] font-semibold text-emerald-700">
              <Icon className="h-4 w-4" name="sparkles" />
              Recommended setup path
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-950">
              Setup plan · Sole Trader
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              Clear Revenue registration, VAT check, and first invoice steps.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[13px] font-semibold text-emerald-800">
                <Icon className="h-3.5 w-3.5" name="document" />
                Form TR1 ready
              </span>
              <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[13px] font-semibold text-emerald-800">
                <Icon className="h-3.5 w-3.5" name="shield" />
                VAT check included
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
