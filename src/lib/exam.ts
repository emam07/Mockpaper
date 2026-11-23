import { DEFAULT_TEST_ID, getMockTest, mockTests } from "@/data/mockTests";
import type { AnswerOption, Subject } from "@/data/questions";

export const ACTIVE_ATTEMPT_KEY = "up-super-tet-2026-active";
export const ATTEMPT_HISTORY_KEY = "up-super-tet-2026-history";

export type SelectedAnswers = Record<number, AnswerOption>;

export interface ActiveAttempt {
  testId: string;
  answers: SelectedAnswers;
  markedQuestions: number[];
  visitedQuestions: number[];
  currentQuestionIndex: number;
  remainingSeconds: number;
  startedAt: number;
}

export interface CompletedAttempt extends ActiveAttempt {
  id: string;
  completedAt: number;
  correct: number;
  wrong: number;
  unattempted: number;
  score: number;
  accuracy: number;
}

export interface SubjectPerformance {
  subject: Subject;
  total: number;
  attempted: number;
  right: number;
  wrong: number;
  score: number;
  accuracy: number;
  needsFocus: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isQuestionIdList(value: unknown, questionCount: number): value is number[] {
  return (
    Array.isArray(value) &&
    value.every((id) => Number.isInteger(id) && id >= 1 && id <= questionCount)
  );
}

function isSelectedAnswers(value: unknown, questionCount: number): value is SelectedAnswers {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([id, answer]) =>
        Number.isInteger(Number(id)) &&
        Number(id) >= 1 &&
        Number(id) <= questionCount &&
        (answer === "A" || answer === "B" || answer === "C" || answer === "D"),
    )
  );
}

function normalizedActiveAttempt(value: unknown): ActiveAttempt | null {
  if (!isRecord(value)) return null;
  const testId = typeof value.testId === "string" ? value.testId : DEFAULT_TEST_ID;
  const test = mockTests.find((candidate) => candidate.id === testId);
  if (!test) return null;
  const normalized: Record<string, unknown> = { ...value, testId };
  if (
    !isSelectedAnswers(normalized.answers, test.questions.length) ||
    !isQuestionIdList(normalized.markedQuestions, test.questions.length) ||
    !isQuestionIdList(normalized.visitedQuestions, test.questions.length) ||
    typeof normalized.currentQuestionIndex !== "number" ||
    !Number.isInteger(normalized.currentQuestionIndex) ||
    normalized.currentQuestionIndex < 0 ||
    normalized.currentQuestionIndex >= test.questions.length ||
    typeof normalized.remainingSeconds !== "number" ||
    !Number.isInteger(normalized.remainingSeconds) ||
    normalized.remainingSeconds < 0 ||
    normalized.remainingSeconds > test.durationSeconds ||
    typeof normalized.startedAt !== "number" ||
    !Number.isFinite(normalized.startedAt) ||
    normalized.startedAt <= 0
  ) {
    return null;
  }
  return {
    testId,
    answers: normalized.answers,
    markedQuestions: normalized.markedQuestions,
    visitedQuestions: normalized.visitedQuestions,
    currentQuestionIndex: normalized.currentQuestionIndex,
    remainingSeconds: normalized.remainingSeconds,
    startedAt: normalized.startedAt,
  };
}

function normalizedCompletedAttempt(value: unknown): CompletedAttempt | null {
  if (!isRecord(value)) return null;
  const active = normalizedActiveAttempt(value);
  if (
    !active ||
    typeof value.id !== "string" ||
    typeof value.completedAt !== "number" ||
    !Number.isFinite(value.completedAt) ||
    typeof value.correct !== "number" ||
    !Number.isInteger(value.correct) ||
    typeof value.wrong !== "number" ||
    !Number.isInteger(value.wrong) ||
    typeof value.unattempted !== "number" ||
    !Number.isInteger(value.unattempted) ||
    typeof value.score !== "number" ||
    !Number.isFinite(value.score) ||
    typeof value.accuracy !== "number" ||
    !Number.isFinite(value.accuracy)
  ) {
    return null;
  }
  return {
    ...active,
    id: value.id,
    completedAt: value.completedAt,
    correct: value.correct,
    wrong: value.wrong,
    unattempted: value.unattempted,
    score: value.score,
    accuracy: value.accuracy,
  };
}

export function readActiveAttempt(): ActiveAttempt | null {
  const raw = localStorage.getItem(ACTIVE_ATTEMPT_KEY);
  if (!raw) return null;

  const attempt = normalizedActiveAttempt(JSON.parse(raw));
  if (!attempt) {
    throw new Error("The saved exam data is invalid. Clear this browser’s saved data to start again.");
  }
  return attempt;
}

export function readAttemptHistory(): CompletedAttempt[] {
  const raw = localStorage.getItem(ATTEMPT_HISTORY_KEY);
  if (!raw) return [];

  const value: unknown = JSON.parse(raw);
  if (!Array.isArray(value)) {
    throw new Error("The saved results data is invalid. Clear this browser’s saved data to continue.");
  }
  const attempts: CompletedAttempt[] = [];
  for (const item of value) {
    const attempt = normalizedCompletedAttempt(item);
    if (!attempt) {
      throw new Error("The saved results data is invalid. Clear this browser’s saved data to continue.");
    }
    attempts.push(attempt);
  }
  return attempts;
}

export function writeActiveAttempt(attempt: ActiveAttempt): void {
  localStorage.setItem(ACTIVE_ATTEMPT_KEY, JSON.stringify(attempt));
}

export function startNewAttempt(testId: string): ActiveAttempt {
  const test = getMockTest(testId);
  return {
    testId: test.id,
    answers: {},
    markedQuestions: [],
    visitedQuestions: [1],
    currentQuestionIndex: 0,
    remainingSeconds: test.durationSeconds,
    startedAt: Date.now(),
  };
}

export function getScoreSummary(testId: string, answers: SelectedAnswers) {
  const test = getMockTest(testId);
  let correct = 0;
  let wrong = 0;

  for (const question of test.questions) {
    const answer = answers[question.id];
    if (!answer) continue;
    if (answer === question.correctAnswer) correct += 1;
    else wrong += 1;
  }

  const attempted = correct + wrong;
  return {
    correct,
    wrong,
    attempted,
    unattempted: test.questions.length - attempted,
    score: correct * test.marksPerCorrect - wrong * test.negativeMarks,
    accuracy: attempted === 0 ? 0 : Math.round((correct / attempted) * 100),
  };
}

export function finishAttempt(attempt: ActiveAttempt): CompletedAttempt {
  const summary = getScoreSummary(attempt.testId, attempt.answers);
  const completed: CompletedAttempt = {
    ...attempt,
    ...summary,
    id: `${attempt.testId}-${attempt.startedAt}`,
    completedAt: Date.now(),
  };
  const history = readAttemptHistory();
  const updatedHistory = [
    completed,
    ...history.filter((savedAttempt) => savedAttempt.id !== completed.id),
  ];
  localStorage.setItem(ATTEMPT_HISTORY_KEY, JSON.stringify(updatedHistory));
  localStorage.removeItem(ACTIVE_ATTEMPT_KEY);
  return completed;
}

export function getSubjectPerformance(
  testId: string,
  answers: SelectedAnswers,
): SubjectPerformance[] {
  const test = getMockTest(testId);
  return test.subjects.map(({ name, count }) => {
    const subjectQuestions = test.questions.filter((question) => question.subject === name);
    let right = 0;
    let wrong = 0;

    for (const question of subjectQuestions) {
      const answer = answers[question.id];
      if (!answer) continue;
      if (answer === question.correctAnswer) right += 1;
      else wrong += 1;
    }

    const attempted = right + wrong;
    const accuracy = attempted === 0 ? 0 : Math.round((right / attempted) * 100);
    return {
      subject: name,
      total: count,
      attempted,
      right,
      wrong,
      score: right * test.marksPerCorrect - wrong * test.negativeMarks,
      accuracy,
      needsFocus: attempted > 0 && (accuracy < 60 || wrong / attempted >= 0.5),
    };
  });
}
