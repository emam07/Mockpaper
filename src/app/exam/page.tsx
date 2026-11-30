"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BrandHeader } from "@/components/BrandHeader";
import { QuestionCard } from "@/components/QuestionCard";
import { QuestionPalette } from "@/components/QuestionPalette";
import { Timer } from "@/components/Timer";
import { DEFAULT_TEST_ID, getMockTest } from "@/data/mockTests";
import type { AnswerOption } from "@/data/questions";
import {
  finishAttempt,
  getAttemptQuestions,
  getDisplayedAnswer,
  getPresentedQuestion,
  getSourceAnswer,
  getScoreSummary,
  readActiveAttempt,
  writeActiveAttempt,
  type ActiveAttempt,
  type CompletedAttempt,
} from "@/lib/exam";

export default function ExamPage() {
  const router = useRouter();
  const [attempt, setAttempt] = useState<ActiveAttempt | null>(null);
  const [ready, setReady] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = readActiveAttempt();
      if (!saved) {
        router.replace("/");
        return;
      }
      const test = getMockTest(saved.testId);
      const savedQuestions = getAttemptQuestions(saved.testId, saved.questionOrder);
      const currentQuestionId = savedQuestions[saved.currentQuestionIndex]?.id;
      if (currentQuestionId === undefined) {
        throw new Error("The saved question order is invalid.");
      }
      setAttempt({
        ...saved,
        currentQuestionIndex: Math.min(
          Math.max(saved.currentQuestionIndex, 0),
          test.questions.length - 1,
        ),
        visitedQuestions: Array.from(
          new Set([...saved.visitedQuestions, currentQuestionId]),
        ),
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load the saved attempt.");
    } finally {
      setReady(true);
    }
  }, [router]);

  useEffect(() => {
    if (!ready || !attempt) return;
    try {
      writeActiveAttempt(attempt);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save your progress.");
    }
  }, [attempt, ready]);

  const submitExam = useCallback((current: ActiveAttempt) => {
    try {
      const completed: CompletedAttempt = finishAttempt(current);
      setAttempt(null);
      setConfirmSubmit(false);
      router.push(`/result?id=${encodeURIComponent(completed.id)}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save your result.");
    }
  }, [router]);

  useEffect(() => {
    if (!attempt || !ready || attempt.remainingSeconds !== 0) return;
    submitExam(attempt);
  }, [attempt, ready, submitExam]);

  useEffect(() => {
    if (!ready || !attempt || attempt.remainingSeconds <= 0) return;
    const timerId = window.setInterval(() => {
      setAttempt((previous) =>
        previous
          ? { ...previous, remainingSeconds: Math.max(0, previous.remainingSeconds - 1) }
          : previous,
      );
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [attempt?.remainingSeconds === 0, ready]);

  const test = attempt ? getMockTest(attempt.testId) : null;
  const questions = useMemo(
    () => attempt ? getAttemptQuestions(attempt.testId, attempt.questionOrder) : [],
    [attempt?.testId, attempt?.questionOrder],
  );
  const currentQuestion = attempt && test
    ? questions[attempt.currentQuestionIndex]
    : null;
  const presentedQuestion = currentQuestion && attempt
    ? getPresentedQuestion(currentQuestion, attempt.optionOrders[currentQuestion.id])
    : null;
  const displayedAnswer = currentQuestion && attempt?.answers[currentQuestion.id]
    ? getDisplayedAnswer(
        attempt.answers[currentQuestion.id],
        attempt.optionOrders[currentQuestion.id],
      )
    : undefined;
  const score = useMemo(
    () => getScoreSummary(attempt?.testId ?? DEFAULT_TEST_ID, attempt?.answers ?? {}),
    [attempt?.answers, attempt?.testId],
  );

  function goToQuestion(index: number) {
    setAttempt((previous) => {
      if (!previous) return previous;
      const attemptQuestions = getAttemptQuestions(previous.testId, previous.questionOrder);
      const safeIndex = Math.min(Math.max(index, 0), attemptQuestions.length - 1);
      return {
        ...previous,
        currentQuestionIndex: safeIndex,
        visitedQuestions: Array.from(
          new Set([...previous.visitedQuestions, attemptQuestions[safeIndex].id]),
        ),
      };
    });
  }

  function chooseAnswer(answer: AnswerOption) {
    if (!currentQuestion) return;
    setAttempt((previous) =>
      previous
        ? {
            ...previous,
            answers: {
              ...previous.answers,
              [currentQuestion.id]: getSourceAnswer(
                answer,
                previous.optionOrders[currentQuestion.id],
              ),
            },
          }
        : previous,
    );
  }

  function clearResponse() {
    if (!currentQuestion) return;
    setAttempt((previous) => {
      if (!previous) return previous;
      const answers = { ...previous.answers };
      delete answers[currentQuestion.id];
      return { ...previous, answers };
    });
  }

  function markAndNext() {
    if (!currentQuestion || !attempt) return;
    setAttempt((previous) =>
      previous
        ? {
            ...previous,
            markedQuestions: Array.from(
              new Set([...previous.markedQuestions, currentQuestion.id]),
            ),
          }
        : previous,
    );
    goToQuestion(
      attempt.currentQuestionIndex === questions.length - 1
        ? questions.length - 1
        : attempt.currentQuestionIndex + 1,
    );
  }

  function saveAndNext() {
    if (!attempt) return;
    if (attempt.currentQuestionIndex === questions.length - 1) {
      setConfirmSubmit(true);
    } else {
      goToQuestion(attempt.currentQuestionIndex + 1);
    }
  }

  if (!ready) return <LoadingPage />;

  if (error && !attempt) {
    return (
      <main className="min-h-screen">
        <BrandHeader showHome />
        <div className="mx-auto max-w-xl px-4 py-16">
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900"
          >
            {error}
          </div>
        </div>
      </main>
    );
  }

  if (!attempt || !test || !currentQuestion || !presentedQuestion) return <LoadingPage />;

  return (
    <main className="min-h-screen pb-10">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="min-w-0">
            <span className="block truncate text-sm font-bold text-slate-900">
              {test.title}
            </span>
            <span className="block text-xs text-slate-500">
              UP Super TET 2026 · Timed practice
            </span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <Timer seconds={attempt.remainingSeconds} />
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Submit Exam
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {error && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        <section
          aria-label="Jump to subject"
          className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm"
        >
          <div className="flex gap-2 overflow-x-auto pb-1">
            {test.subjects.map((subject) => (
              <button
                key={subject.name}
                type="button"
                onClick={() => {
                  const firstQuestionIndex = questions.findIndex(
                    (question) => question.subject === subject.name,
                  );
                  if (firstQuestionIndex >= 0) goToQuestion(firstQuestionIndex);
                }}
                title={`${subject.name} · ${subject.count} questions`}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  currentQuestion.subject === subject.name
                    ? "bg-blue-700 text-white"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {subject.name} <span className="ml-1 opacity-70">({subject.count})</span>
              </button>
            ))}
          </div>
        </section>

        <div className="mb-4 mt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">{test.title}</p>
            <p className="text-xs text-slate-500">
              Answered {score.attempted} of {questions.length} · Marked for review{" "}
              {attempt.markedQuestions.length}
            </p>
          </div>
          <div className="h-2 w-40 overflow-hidden rounded-full bg-slate-200 sm:w-56">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${(score.attempted / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div>
            <QuestionCard
              question={presentedQuestion}
              number={attempt.currentQuestionIndex + 1}
              total={questions.length}
              selectedAnswer={displayedAnswer}
              onSelect={chooseAnswer}
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => goToQuestion(attempt.currentQuestionIndex - 1)}
                disabled={attempt.currentQuestionIndex === 0}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={clearResponse}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-200/70"
              >
                Clear Response
              </button>
              <button
                type="button"
                onClick={markAndNext}
                className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 transition hover:bg-amber-100"
              >
                Mark for Review &amp; Next
              </button>
              <button
                type="button"
                onClick={saveAndNext}
                className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                {attempt.currentQuestionIndex === questions.length - 1
                  ? "Save & Submit"
                  : "Save & Next"}
                {attempt.currentQuestionIndex !== questions.length - 1 && " →"}
              </button>
            </div>
          </div>

          <QuestionPalette
            questions={questions}
            currentQuestionId={currentQuestion.id}
            answers={attempt.answers}
            visitedQuestions={attempt.visitedQuestions}
            markedQuestions={attempt.markedQuestions}
            onJump={goToQuestion}
          />
        </div>
      </div>

      {confirmSubmit && (
        <SubmitDialog
          attempted={score.attempted}
          unattempted={score.unattempted}
          onCancel={() => setConfirmSubmit(false)}
          onConfirm={() => submitExam(attempt)}
          hasError={Boolean(error)}
          errorMessage={error}
        />
      )}
    </main>
  );
}

function SubmitDialog({
  attempted,
  unattempted,
  onCancel,
  onConfirm,
  hasError,
  errorMessage,
}: {
  attempted: number;
  unattempted: number;
  onCancel: () => void;
  onConfirm: () => void;
  hasError: boolean;
  errorMessage: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-700">
          ?
        </div>
        <h2 id="submit-title" className="mt-4 text-xl font-bold text-slate-900">
          Submit your examination?
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          You have attempted <strong className="text-slate-900">{attempted}</strong> questions
          and left <strong className="text-slate-900">{unattempted}</strong> unattempted.
          You can’t change your answers after submitting.
        </p>
        {hasError && (
          <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-800">
            {errorMessage}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Keep working
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
          >
            Submit exam
          </button>
        </div>
      </div>
    </div>
  );
}

function LoadingPage() {
  return (
    <main className="min-h-screen">
      <BrandHeader showHome />
      <p className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500 sm:px-6 lg:px-8">
        Loading your saved examination…
      </p>
    </main>
  );
}
