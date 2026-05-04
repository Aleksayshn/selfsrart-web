export type WorkType = "freelancer" | "contractor" | "ecommerce" | "unsure";
export type IncomeExpectation = "under-40k" | "40k-80k" | "above-80k";
export type Residency = "irish-resident" | "new-to-ireland" | "not-sure";
export type HiringPlans = "no" | "maybe-later" | "yes";
export type SetupPreference = "simple" | "optimise-later";

export type AnswerKey = "workType" | "income" | "residency" | "hiring" | "preference";

export type Answers = {
  workType?: WorkType;
  income?: IncomeExpectation;
  residency?: Residency;
  hiring?: HiringPlans;
  preference?: SetupPreference;
};

export type CompleteAnswers = Required<Answers>;

export type QuestionOption = {
  label: string;
  value: string;
};

export type Question = {
  key: AnswerKey;
  title: string;
  helper: string;
  options: QuestionOption[];
};
