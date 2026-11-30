"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BrandHeader } from "@/components/BrandHeader";
import { ReviewList } from "@/components/ReviewList";
import { SubjectAnalysisTable } from "@/components/SubjectAnalysisTable";
import { DEFAULT_TEST_ID, getMockTest } from "@/data/mockTests";
import {
  getAttemptQuestions,
  getScoreSummary,
  getSubjectPerformance,
  readAttemptHistory,
  type CompletedAttempt,
} from "@/lib/exam";

export default function ResultPage() {
  const [history, setHistory] = useState<CompletedAttempt[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = readAttemptHistory().sort((a, b) => b.completedAt - a.completedAt);
      setHistory(saved);
      const requestedId = new URLSearchParams(window.location.search).get("id");
      setSelectedId(
        saved.some((attempt) => attempt.id === requestedId)
          ? requestedId ?? ""
          : saved[0]?.id ?? "",
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load past results.");
    } finally {
      setReady(true);
    }
  }, []);

  const selectedAttempt = history.find((attempt) => attempt.id === selectedId);
  const selectedTest = selectedAttempt
    ? getMockTest(selectedAttempt.testId)
    : undefined;
  const reviewQuestions = useMemo(
    () =>
      selectedAttempt
        ? getAttemptQuestions(selectedAttempt.testId, selectedAttempt.questionOrder)
        : [],
    [selectedAttempt?.testId, selectedAttempt?.questionOrder],
  );
  const summary = useMemo(
    () =>
      getScoreSummary(
        selectedAttempt?.testId ?? DEFAULT_TEST_ID,
        selectedAttempt?.answers ?? {},
      ),
    [selectedAttempt?.answers, selectedAttempt?.testId],
  );
  const subjectPerformance = useMemo(
    () =>
      getSubjectPerformance(
        selectedAttempt?.testId ?? DEFAULT_TEST_ID,
        selectedAttempt?.answers ?? {},
      ),
    [selectedAttempt?.answers, selectedAttempt?.testId],
  );

  return (
    <main className="min-h-screen pb-12">
      <BrandHeader showHome />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Mock examination
            </p>
            <h1 className="mt-1 text-3xl font-bold text-slate-950">Results &amp; analysis</h1>
            <p className="mt-2 text-sm text-slate-600">
              Review your score, subject strengths, and every answer explanation.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
          >
            Back to home
          </Link>
        </div>

        {error && (
          <div role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        {!ready ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
            Loading saved results…
          </div>
        ) : history.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-700">
              ✓
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">No completed attempts yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
              Once you submit a mock examination, your scorecard and answer review will be saved here on this device.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
            >
              Start a mock exam
            </Link>
          </div>
        ) : (
          <>
            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-bold text-slate-900">Completed attempts</h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Choose a saved scorecard to review.
                  </p>
                </div>
                <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
                  {history.map((attempt, index) => (
                    <button
                      key={attempt.id}
                      type="button"
                      onClick={() => setSelectedId(attempt.id)}
                      aria-pressed={attempt.id === selectedId}
                      className={`shrink-0 rounded-xl border px-3 py-2 text-left transition ${
                        attempt.id === selectedId
                          ? "border-blue-700 bg-blue-50 ring-1 ring-blue-200"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <span className="block max-w-48 truncate text-xs font-bold text-slate-800">
                        {getMockTest(attempt.testId).title}
                      </span>
                      <span className="mt-1 block text-[11px] text-slate-500">
                        {formatDate(attempt.completedAt)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {selectedAttempt && selectedTest && (
              <>
                <section aria-label="Score summary" className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                  <ScoreCard
                    label="Final score"
                    value={`${summary.score}`}
                    detail={`out of ${selectedTest.maxMarks}`}
                    tone="blue"
                  />
                  <ScoreCard
                    label="Right attempts"
                    value={`${summary.correct}`}
                    detail={`+${summary.correct * 3} marks`}
                    tone="green"
                  />
                  <ScoreCard
                    label="Wrong attempts"
                    value={`${summary.wrong}`}
                    detail={`−${summary.wrong * selectedTest.negativeMarks} marks deducted`}
                    tone="red"
                  />
                  <ScoreCard
                    label="Unattempted"
                    value={`${summary.unattempted}`}
                    detail="0 marks"
                    tone="slate"
                  />
                  <ScoreCard
                    label="Overall accuracy"
                    value={`${summary.accuracy}%`}
                    detail={`${summary.attempted} attempted`}
                    tone="indigo"
                  />
                </section>

                <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-950">
                  <strong>Paper:</strong> {selectedTest.title} · <strong>Scoring:</strong>{" "}
                  ({summary.correct} correct × {selectedTest.marksPerCorrect}) − ({summary.wrong} wrong × {selectedTest.negativeMarks}) ={" "}
                  <strong>{summary.score} marks</strong>. Completed {formatDate(selectedAttempt.completedAt)}.
                </div>

                <div className="space-y-6">
                  <SubjectAnalysisTable rows={subjectPerformance} />
                  <ReviewList
                    questions={reviewQuestions}
                    answers={selectedAttempt.answers}
                    optionOrders={selectedAttempt.optionOrders}
                  />
                </div>
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}

function ScoreCard({
  label,
  value,
  detail,
  tone,
}: {
  label: string;
  value: string;
  detail: string;
  tone: "blue" | "green" | "red" | "slate" | "indigo";
}) {
  const tones = {
    blue: "border-blue-100 bg-blue-50 text-blue-800",
    green: "border-emerald-100 bg-emerald-50 text-emerald-800",
    red: "border-red-100 bg-red-50 text-red-800",
    slate: "border-slate-200 bg-white text-slate-800",
    indigo: "border-indigo-100 bg-indigo-50 text-indigo-800",
  };
  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${tones[tone]}`}>
      <p className="text-xs font-semibold opacity-80">{label}</p>
      <p className="mt-2 text-3xl font-black tabular-nums">{value}</p>
      <p className="mt-1 text-xs opacity-70">{detail}</p>
    </div>
  );
}

function formatDate(timestamp: number): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(timestamp);
}
