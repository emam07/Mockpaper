"use client";

import type { AnswerOption, Question } from "@/data/questions";

interface QuestionPaletteProps {
  questions: Question[];
  currentQuestionId: number;
  answers: Record<number, AnswerOption>;
  visitedQuestions: number[];
  markedQuestions: number[];
  onJump: (questionIndex: number) => void;
}

export function QuestionPalette({
  questions,
  currentQuestionId,
  answers,
  visitedQuestions,
  markedQuestions,
  onJump,
}: QuestionPaletteProps) {
  const visited = new Set(visitedQuestions);
  const marked = new Set(markedQuestions);

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-bold text-slate-900">Question palette</h2>
        <span className="text-xs text-slate-500">{questions.length} questions</span>
      </div>
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-10 lg:grid-cols-6">
        {questions.map((question, index) => {
          const isMarked = marked.has(question.id);
          const isAnswered = Boolean(answers[question.id]);
          const isVisited = visited.has(question.id);
          let status =
            "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400";
          if (isMarked) status = "border-amber-500 bg-amber-100 text-amber-900";
          else if (isAnswered) status = "border-emerald-500 bg-emerald-100 text-emerald-900";
          else if (isVisited) status = "border-rose-400 bg-rose-100 text-rose-900";

          return (
            <button
              key={question.id}
              type="button"
              onClick={() => onJump(index)}
              aria-label={`Go to question ${index + 1}${isMarked ? ", marked for review" : isAnswered ? ", answered" : isVisited ? ", not answered" : ", not visited"}`}
              aria-current={currentQuestionId === question.id ? "page" : undefined}
              className={`flex aspect-square items-center justify-center rounded-lg border text-xs font-bold transition hover:-translate-y-0.5 ${
                status
              } ${
                currentQuestionId === question.id
                  ? "outline outline-2 outline-offset-2 outline-blue-600"
                  : ""
              }`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
        <Legend color="bg-slate-100" label="Not visited" />
        <Legend color="bg-emerald-100" label="Answered" />
        <Legend color="bg-rose-100" label="Not answered" />
        <Legend color="bg-amber-100" label="Marked for review" />
      </div>
    </aside>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded border border-slate-300 ${color}`} />
      <span>{label}</span>
    </div>
  );
}
