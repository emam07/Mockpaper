import { questions as paperOneQuestions } from "./questions";
import { questions as paperTwoQuestions } from "./fullLengthMock2";
import { questions as scienceQuestions } from "./scienceMock";
import { thirdMockQuestions } from "./thirdMockQuestions";
import type { Question } from "./questions";

export interface SubjectSection {
  name: string;
  count: number;
  start: number;
  end: number;
}

export interface MockTest {
  id: string;
  title: string;
  description: string;
  source: string;
  questions: Question[];
  subjects: SubjectSection[];
  durationSeconds: number;
  marksPerCorrect: number;
  negativeMarks: number;
  maxMarks: number;
}

function createTest(
  test: Omit<MockTest, "subjects" | "maxMarks">,
): MockTest {
  const grouped = new Map<string, number[]>();
  for (const question of test.questions) {
    const ids = grouped.get(question.subject) ?? [];
    ids.push(question.id);
    grouped.set(question.subject, ids);
  }
  const subjects = Array.from(grouped, ([name, ids]) => ({
    name,
    count: ids.length,
    start: Math.min(...ids),
    end: Math.max(...ids),
  }));
  return {
    ...test,
    subjects,
    maxMarks: test.questions.length * test.marksPerCorrect,
  };
}

export const mockTests: MockTest[] = [
  createTest({
    id: "full-length-paper-1",
    title: "Full-Length Mock · Paper 1",
    description:
      "The 120-question full-length paper with passage questions and written explanations.",
    source: "UPSuperTET2026FullLengthMockTest.pdf",
    questions: paperOneQuestions,
    durationSeconds: 120 * 60,
    marksPerCorrect: 3,
    negativeMarks: 1,
  }),
  createTest({
    id: "full-length-paper-2",
    title: "Full-Length Mock · Paper 2",
    description:
      "The second provided 120-question paper. Its source includes an answer key; explanations are labelled accordingly.",
    source: "UP_Super_TET_2026_Full_Mock_Test_120_Questions.pdf",
    questions: paperTwoQuestions,
    durationSeconds: 120 * 60,
    marksPerCorrect: 3,
    negativeMarks: 1,
  }),
  createTest({
    id: "science-practice-160",
    title: "Science Practice · 160 Questions",
    description:
      "All 160 questions from the topic-wise Science PDF. Suggested time: one minute per question; app scoring uses +3/−1 for practice.",
    source: "SuperTET_Science_Mock_Test_160_Questions.pdf",
    questions: scienceQuestions,
    durationSeconds: 160 * 60,
    marksPerCorrect: 3,
    negativeMarks: 1,
  }),
  createTest({
    id: "full-length-paper-3",
    title: "Full-Length Mock · Paper 3",
    description:
      "A new 120-question practice paper with original questions following the same section distribution.",
    source: "New original practice set",
    questions: thirdMockQuestions,
    durationSeconds: 120 * 60,
    marksPerCorrect: 3,
    negativeMarks: 1,
  }),
];

export const DEFAULT_TEST_ID = mockTests[0].id;

export function getMockTest(testId: string): MockTest {
  const test = mockTests.find((candidate) => candidate.id === testId);
  if (!test) {
    throw new Error(`Unknown mock paper "${testId}". Return home and start a listed paper.`);
  }
  return test;
}
