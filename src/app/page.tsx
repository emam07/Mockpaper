"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandHeader } from "@/components/BrandHeader";
import { getMockTest, mockTests } from "@/data/mockTests";
import {
  readActiveAttempt,
  readAttemptHistory,
  startNewAttempt,
  writeActiveAttempt,
  type ActiveAttempt,
  type CompletedAttempt,
} from "@/lib/exam";

export default function HomePage() {
  const [activeAttempt, setActiveAttempt] = useState<ActiveAttempt | null>(null);
  const [history, setHistory] = useState<CompletedAttempt[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setActiveAttempt(readActiveAttempt());
      setHistory(readAttemptHistory());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not read saved exam data.");
    } finally {
      setReady(true);
    }
  }, []);

  function beginExam(testId: string) {
    try {
      const test = getMockTest(testId);
      if (
        activeAttempt &&
        !window.confirm(
          `Starting "${test.title}" will replace your saved in-progress attempt. Continue?`,
        )
      ) {
        return;
      }
      writeActiveAttempt(startNewAttempt(testId));
      window.location.assign("/exam");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save your exam.");
    }
  }

  const activeTest = activeAttempt
    ? mockTests.find((test) => test.id === activeAttempt.testId)
    : undefined;

  return (
    <main className="min-h-screen">
      <BrandHeader />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        <section className="overflow-hidden rounded-3xl bg-[#10233f] text-white shadow-xl">
          <div className="grid gap-8 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:px-14">
            <div>
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-blue-100">
                PRIMARY ASSISTANT TEACHER · 2026
              </span>
              <h1 className="mt-5 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Choose a mock paper and practise in exam conditions.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                All {mockTests.length} papers are available as timed interactive
                exams. Each new full-length paper keeps the PDF&apos;s original
                120-minute limit.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {activeAttempt && activeTest && (
                  <Link
                    href="/exam"
                    className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                  >
                    Resume {activeTest.title}
                  </Link>
                )}
                <Link
                  href="/result"
                  className="rounded-xl border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  View Past Results{history.length > 0 ? ` (${history.length})` : ""}
                </Link>
              </div>
              {activeAttempt && activeTest && (
                <p className="mt-3 text-xs text-blue-100">
                  Saved: {activeTest.title} · {Math.floor(activeAttempt.remainingSeconds / 60)} minutes remaining.
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <PatternCard
                value={String(mockTests.length)}
                label="Interactive practice papers"
              />
              <PatternCard value="120 / 160" label="Questions per paper" />
              <PatternCard value="120–160 min" label="Suggested times" />
              <PatternCard value="+3 / −1" label="Practice scoring" />
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Interactive exams
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">Available mock papers</h2>
            </div>
            <span className="text-xs text-slate-500">
              Each paper has separate progress and scorecards.
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {mockTests.map((test, index) => {
              const isActive = activeAttempt?.testId === test.id;
              return (
                <article
                  key={test.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-black text-blue-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-bold text-slate-900">{test.title}</h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {test.questions.length} questions · {formatDuration(test.durationSeconds)} · {test.maxMarks} max marks
                        </p>
                      </div>
                    </div>
                    {isActive && (
                      <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
                        IN PROGRESS
                      </span>
                    )}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">
                    {test.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className="text-xs text-slate-500">
                      {test.subjects.length} {test.subjects.length === 1 ? "topic" : "sections"} · +{test.marksPerCorrect} / −{test.negativeMarks}
                    </span>
                    {isActive ? (
                      <Link
                        href="/exam"
                        className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-800 hover:bg-blue-100"
                      >
                        Resume paper
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => beginExam(test.id)}
                        disabled={!ready}
                        className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800 disabled:cursor-wait disabled:opacity-70"
                      >
                        Start paper
                      </button>
                    )}
                  </div>
                  <p className="mt-2 truncate text-[11px] text-slate-400" title={test.source}>
                    Source:{" "}
                    {test.sourceUrl ? (
                      <a
                        href={test.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline hover:text-blue-700"
                      >
                        {test.source}
                      </a>
                    ) : (
                      test.source
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Before you begin
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">Practice instructions</h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
              <Instruction>Choose an interactive exam above. It keeps its own question palette and timer.</Instruction>
              <Instruction>Question and answer choices shuffle for each new attempt; resuming keeps the saved order.</Instruction>
              <Instruction>Correct answer: +3 marks. Incorrect answer: −1 mark. Unattempted: 0 marks.</Instruction>
              <Instruction>The timer submits automatically when it reaches zero; you may also submit early.</Instruction>
              <Instruction>Use the question palette to revisit items and mark questions for review.</Instruction>
              <Instruction>Completed results are saved separately and remain available for future review.</Instruction>
            </ul>
            <p className="mt-5 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
              These are practice papers, not official examination papers. No account,
              server, database, or network connection is used to store your responses.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Paper 3 blueprint
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Original 120-question full-length mock
            </h2>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {mockTests[3].subjects.map((subject) => (
                <div
                  key={subject.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3"
                >
                  <span className="text-sm font-medium text-slate-700">{subject.name}</span>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-slate-700 shadow-sm">
                    {subject.count} Q
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function PatternCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
      <p className="text-2xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-slate-300">{label}</p>
    </div>
  );
}

function Instruction({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
        ✓
      </span>
      <span>{children}</span>
    </li>
  );
}

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return hours > 0
    ? remainingMinutes > 0
      ? `${hours} hr ${remainingMinutes} min`
      : `${hours} hr`
    : `${minutes} min`;
}
