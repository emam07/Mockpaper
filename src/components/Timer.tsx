"use client";

interface TimerProps {
  seconds: number;
}

export function Timer({ seconds }: TimerProps) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const urgent = seconds <= 5 * 60;

  return (
    <div
      aria-live="polite"
      className={`flex min-w-[100px] items-center justify-center gap-2 rounded-xl border px-3 py-2 font-mono text-lg font-bold tabular-nums ${
        urgent
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-slate-200 bg-white text-slate-900"
      }`}
    >
      <span aria-hidden="true" className="text-sm">◷</span>
      {String(minutes).padStart(2, "0")}:{String(remainingSeconds).padStart(2, "0")}
    </div>
  );
}
