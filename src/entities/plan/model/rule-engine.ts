import type { CompleteAnswers } from "@/src/entities/onboarding/model/types";

export type BusinessType = "Sole Trader" | "Limited Company";

export type PlanStep = {
  id: string;
  title: string;
  description: string;
  status: "todo";
};

export type GeneratedPlan = {
  businessType: BusinessType;
  reason: string;
  steps: PlanStep[];
  notes: string[];
};

function getBusinessType(answers: CompleteAnswers): Pick<GeneratedPlan, "businessType" | "reason"> {
  const incomeUnder80k = answers.income !== "above-80k";

  if (incomeUnder80k && answers.hiring === "no" && answers.preference === "simple") {
    return {
      businessType: "Sole Trader",
      reason:
        "You expect income below €80k, do not plan to hire yet, and want the simplest setup.",
    };
  }

  if (answers.income === "above-80k" || answers.hiring === "yes") {
    return {
      businessType: "Limited Company",
      reason:
        "Your income or hiring plans may make a company setup worth considering from the start.",
    };
  }

  return {
    businessType: "Sole Trader",
    reason:
      "This keeps your first setup simple. You can review a limited company later if your plans change.",
  };
}

function getVatDescription(answers: CompleteAnswers) {
  if (answers.income === "under-40k") {
    return "VAT is not required yet based on your expected income. Keep records as income grows.";
  }

  return "Check whether your expected income brings you near the Irish VAT threshold.";
}

function getSteps(answers: CompleteAnswers, businessType: BusinessType): PlanStep[] {
  const sharedSteps: PlanStep[] = [
    {
      id: "confirm-tax-residency",
      title: "Confirm tax residency",
      description: "Make sure your Irish tax residency position is clear before registering.",
      status: "todo",
    },
    {
      id: "vat-threshold-check",
      title: "VAT threshold check",
      description: getVatDescription(answers),
      status: "todo",
    },
    {
      id: "set-up-invoicing",
      title: "Set up invoicing",
      description: "Create a simple invoice template and keep clear records from day one.",
      status: "todo",
    },
    {
      id: "add-filing-reminders",
      title: "Add filing reminders",
      description: "Add reminders for Irish filing dates so nothing is left to memory.",
      status: "todo",
    },
  ];

  if (businessType === "Limited Company") {
    return [
      sharedSteps[0],
      {
        id: "register-company-cro",
        title: "Register company with CRO",
        description: "Prepare your company name, directors, and incorporation details.",
        status: "todo",
      },
      {
        id: "register-company-revenue",
        title: "Register company taxes with Revenue",
        description: "Set up the company for the relevant Revenue registrations after incorporation.",
        status: "todo",
      },
      ...sharedSteps.slice(1),
    ];
  }

  return [
    sharedSteps[0],
    {
      id: "register-self-employed",
      title: "Register as self-employed (TR1)",
      description: "Register with Revenue as a self-employed person before you begin trading.",
      status: "todo",
    },
    ...sharedSteps.slice(1),
  ];
}

export function generatePlan(answers: CompleteAnswers): GeneratedPlan {
  const recommendation = getBusinessType(answers);
  const notes: string[] = [];

  if (answers.residency !== "irish-resident") {
    notes.push("Confirm Irish tax residency before registering");
  }

  if (answers.income === "under-40k") {
    notes.push("VAT not required yet based on your expected income.");
  } else {
    notes.push("VAT check required before you finalise registration.");
  }

  if (answers.hiring === "maybe-later") {
    notes.push("Review your structure before hiring your first worker.");
  }

  return {
    ...recommendation,
    steps: getSteps(answers, recommendation.businessType),
    notes,
  };
}
