import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8faf9] px-6 text-center">
      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-xl max-w-md">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 font-mono font-bold">
          404
        </div>
        <h1 className="text-xl font-bold text-slate-900">Store Message</h1>
        <p className="mt-2 text-sm text-slate-500">
          The requested route could not be found.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            href="/ar"
            className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            العربية (/ar)
          </Link>
          <Link
            href="/en"
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            English (/en)
          </Link>
        </div>
      </div>
    </div>
  );
}
