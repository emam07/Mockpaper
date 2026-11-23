import Link from "next/link";

interface BrandHeaderProps {
  showHome?: boolean;
}

export function BrandHeader({ showHome = false }: BrandHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-sm font-black text-white">
            ST
          </span>
          <span>
            <span className="block text-sm font-bold text-slate-900">Super TET 2026</span>
            <span className="block text-xs text-slate-500">Mock examination</span>
          </span>
        </Link>
        {showHome && (
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Home
          </Link>
        )}
      </div>
    </header>
  );
}
