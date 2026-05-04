import type { Question } from "./types";

export const onboardingQuestions: Question[] = [
  {
    key: "workType",
    title: "What kind of work are you starting?",
    helper: "Pick the closest option. You can change it later.",
    options: [
      { label: "Freelancer", value: "freelancer" },
      { label: "Contractor", value: "contractor" },
      { label: "Ecommerce", value: "ecommerce" },
      { label: "Unsure", value: "unsure" },
    ],
  },
  {
    key: "income",
    title: "What do you expect to earn in year one?",
    helper: "A rough range is enough for this setup plan.",
    options: [
      { label: "Under €40k", value: "under-40k" },
      { label: "€40k–€80k", value: "40k-80k" },
      { label: "Above €80k", value: "above-80k" },
    ],
  },
  {
    key: "residency",
    title: "What is your Irish tax residency status?",
    helper: "This helps decide what to check before registration.",
    options: [
      { label: "Irish resident", value: "irish-resident" },
      { label: "New to Ireland", value: "new-to-ireland" },
      { label: "Not sure", value: "not-sure" },
    ],
  },
  {
    key: "hiring",
    title: "Do you plan to hire people soon?",
    helper: "This can affect how much company admin is worth taking on.",
    options: [
      { label: "No", value: "no" },
      { label: "Maybe later", value: "maybe-later" },
      { label: "Yes", value: "yes" },
    ],
  },
  {
    key: "preference",
    title: "What matters more right now?",
    helper: "Choose the setup style you want to start with.",
    options: [
      { label: "Keep it simple", value: "simple" },
      { label: "Optimise for tax later", value: "optimise-later" },
    ],
  },
];
