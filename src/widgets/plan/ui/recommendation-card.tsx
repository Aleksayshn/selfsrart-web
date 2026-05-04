import type { GeneratedPlan } from "@/src/entities/plan/model/rule-engine";

type RecommendationCardProps = {
  plan: GeneratedPlan;
};

export function RecommendationCard({ plan }: RecommendationCardProps) {
  return (
    <section aria-labelledby="recommendation-heading">
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-emerald-800">
          Recommended structure
        </p>
        <h2
          className="mt-3 text-3xl font-semibold tracking-tight text-slate-950"
          id="recommendation-heading"
        >
          {plan.businessType}
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-800">{plan.reason}</p>
      </div>
    </section>
  );
}
