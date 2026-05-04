import type { Answers, CompleteAnswers } from "./types";

const STORAGE_KEY = "selfstart.answers";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function loadAnswers(): Answers {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return {};
    }

    const parsed: unknown = JSON.parse(stored);

    if (!isRecord(parsed)) {
      return {};
    }

    return parsed as Answers;
  } catch {
    return {};
  }
}

export function saveAnswers(answers: Answers) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
}

export function isCompleteAnswers(answers: Answers): answers is CompleteAnswers {
  return Boolean(
    answers.workType &&
      answers.income &&
      answers.residency &&
      answers.hiring &&
      answers.preference,
  );
}
