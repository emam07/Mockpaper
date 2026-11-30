"use client";

import type { AnswerOption, Question } from "@/data/questions";

interface QuestionCardProps {
  question: Question;
  number: number;
  total: number;
  selectedAnswer?: AnswerOption;
  onSelect: (answer: AnswerOption) => void;
}

export function QuestionCard({
  question,
  number,
  total,
  selectedAnswer,
  onSelect,
}: QuestionCardProps) {
  const labels: AnswerOption[] = ["A", "B", "C", "D"];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Question {number} of {total}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {question.subSection && (
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              {question.subSection}
            </span>
          )}
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {question.subject}
          </span>
        </div>
      </div>

      {question.passage && (
        <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/70 p-4 sm:p-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-800">
            Comprehension passage
          </p>
          <p className="text-sm leading-7 text-slate-700">{question.passage}</p>
        </div>
      )}

      <h1 className="mb-7 text-lg font-semibold leading-8 text-slate-900 sm:text-xl">
        {question.question}
      </h1>

      <div className="space-y-3">
        {labels.map((label) => {
          const selected = selectedAnswer === label;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onSelect(label)}
              aria-pressed={selected}
              className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${
                selected
                  ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100"
                  : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  selected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                {label}
              </span>
              <span className="pt-0.5 text-sm leading-6 text-slate-800">
                {question.options[label]}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
