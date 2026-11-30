"use client";

import { useMemo, useState } from "react";
import {
  type AnswerOption,
  type Question,
} from "@/data/questions";
import { getDisplayedAnswer, getPresentedQuestion } from "@/lib/exam";

type ReviewFilter = "all" | "wrong" | "right" | "unattempted";

interface ReviewListProps {
  questions: Question[];
  answers: Record<number, AnswerOption>;
  optionOrders: Record<number, AnswerOption[]>;
}

const filters: { id: ReviewFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "wrong", label: "Wrong Only" },
  { id: "right", label: "Right Only" },
  { id: "unattempted", label: "Unattempted" },
];

export function ReviewList({ questions, answers, optionOrders }: ReviewListProps) {
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const questionCounts = useMemo(() => {
    let right = 0;
    let wrong = 0;
    for (const question of questions) {
      const answer = answers[question.id];
      if (!answer) continue;
      if (answer === question.correctAnswer) right += 1;
      else wrong += 1;
    }
    return {
      right,
      wrong,
      unattempted: questions.length - right - wrong,
    };
  }, [answers, questions]);

  const filteredQuestions = questions
    .map((question, index) => ({ question, number: index + 1 }))
    .filter(({ question }) => {
      const answer = answers[question.id];
      if (filter === "right") return answer === question.correctAnswer;
      if (filter === "wrong") return Boolean(answer) && answer !== question.correctAnswer;
      if (filter === "unattempted") return !answer;
      return true;
    });

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
          Learn from every answer
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">
          Question-by-question review
        </h2>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {filters.map(({ id, label }) => {
          const count =
            id === "all"
              ? questions.length
              : id === "right"
                ? questionCounts.right
                : id === "wrong"
                  ? questionCounts.wrong
                  : questionCounts.unattempted;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${
                filter === id
                  ? "border-blue-700 bg-blue-700 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {label} ({count})
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {filteredQuestions.map(({ question, number }) => {
          const selected = answers[question.id];
          const isRight = selected === question.correctAnswer;
          const optionOrder = optionOrders[question.id];
          const presentedQuestion = getPresentedQuestion(question, optionOrder);
          const displayedSelected = selected
            ? getDisplayedAnswer(selected, optionOrder)
            : undefined;
          const marks = selected ? (isRight ? "+3" : "-1") : "0";
          return (
            <article
              key={question.id}
              className="rounded-xl border border-slate-200 p-4 sm:p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-slate-900">
                  Q{number}
                  {question.subSection && (
                    <span className="ml-2 font-medium text-indigo-700">
                      · {question.subSection}
                    </span>
                  )}
                </p>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                    selected
                      ? isRight
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-red-100 text-red-800"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {marks} marks
                </span>
              </div>
              <p className="mb-4 text-sm font-medium leading-6 text-slate-800">
                {question.question}
              </p>
              {question.passage && (
                <p className="mb-4 rounded-lg bg-blue-50 p-3 text-xs leading-5 text-slate-700">
                  {question.passage}
                </p>
              )}
              <div className="grid gap-2 sm:grid-cols-2">
                {(["A", "B", "C", "D"] as const).map((option) => {
                  const isCorrect = option === presentedQuestion.correctAnswer;
                  const isSelected = option === displayedSelected;
                  let style = "border-slate-200 bg-white text-slate-700";
                  if (isCorrect) style = "border-emerald-300 bg-emerald-50 text-emerald-900";
                  else if (isSelected) style = "border-red-300 bg-red-50 text-red-900";
                  return (
                    <div
                      key={option}
                      className={`rounded-lg border p-3 text-xs leading-5 ${style}`}
                    >
                      <span className="mr-1.5 font-bold">{option}.</span>
                      {presentedQuestion.options[option]}
                      {isSelected && <span className="ml-1 font-bold">(Your answer)</span>}
                      {isCorrect && <span className="ml-1 font-bold">(Correct)</span>}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 rounded-lg bg-slate-50 p-3">
                <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                  Explanation
                </p>
                <p className="text-xs leading-5 text-slate-700">{question.explanation}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
