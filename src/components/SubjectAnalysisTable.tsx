import type { SubjectPerformance } from "@/lib/exam";

interface SubjectAnalysisTableProps {
  rows: SubjectPerformance[];
}

export function SubjectAnalysisTable({ rows }: SubjectAnalysisTableProps) {
  const focusSubjects = rows.filter((row) => row.needsFocus);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
          Performance breakdown
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">
          Subject-wise analysis
        </h2>
      </div>

      {focusSubjects.length > 0 ? (
        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-semibold text-amber-950">Needs revision first</p>
          <p className="mt-1 text-sm leading-6 text-amber-900">
            Focus on {focusSubjects.map((row) => row.subject).join(", ")}. These
            subjects have below 60% accuracy or at least half of attempted answers
            were incorrect.
          </p>
        </div>
      ) : (
        <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          No attempted subject currently meets the needs-focus threshold. Keep
          practising to build consistency.
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th className="pb-3 pr-4 font-semibold">Subject</th>
              <th className="px-3 pb-3 text-center font-semibold">Total</th>
              <th className="px-3 pb-3 text-center font-semibold">Attempted</th>
              <th className="px-3 pb-3 text-center font-semibold">Right</th>
              <th className="px-3 pb-3 text-center font-semibold">Wrong</th>
              <th className="px-3 pb-3 text-center font-semibold">Net score</th>
              <th className="px-3 pb-3 text-center font-semibold">Accuracy</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.subject}
                className="border-b border-slate-100 last:border-0"
              >
                <th className="py-3 pr-4 font-medium text-slate-800">
                  <span>{row.subject}</span>
                  {row.needsFocus && (
                    <span className="ml-2 inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                      Needs Focus
                    </span>
                  )}
                </th>
                <td className="px-3 py-3 text-center text-slate-600">{row.total}</td>
                <td className="px-3 py-3 text-center text-slate-600">{row.attempted}</td>
                <td className="px-3 py-3 text-center font-semibold text-emerald-700">{row.right}</td>
                <td className="px-3 py-3 text-center font-semibold text-red-700">{row.wrong}</td>
                <td className="px-3 py-3 text-center font-semibold text-slate-800">{row.score}</td>
                <td className="px-3 py-3 text-center text-slate-600">{row.accuracy}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
