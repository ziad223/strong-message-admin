export function SkeletonBlock({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`animate-pulse rounded-2xl ${
        dark
          ? "bg-gradient-to-r from-white/6 via-white/12 to-white/6"
          : "bg-gradient-to-r from-slate-200/70 via-slate-100 to-slate-200/70"
      } ${className}`}
    />
  );
}

export function TableRowsSkeleton({
  rows = 5,
  cols = 5,
}: {
  rows?: number;
  cols?: number;
}) {
  return (
    <div className="divide-y divide-slate-100 p-4">
      {Array.from({ length: rows }).map((_, rIdx) => (
        <div
          key={rIdx}
          className="grid items-center gap-4 py-3.5"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: cols }).map((__, cIdx) => (
            <SkeletonBlock key={cIdx} className="h-4 w-full rounded-lg" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function TicketDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-9 w-36 rounded-xl" />
        <SkeletonBlock className="h-9 w-44 rounded-xl" />
      </div>
      <div className="rounded-3xl border border-slate-200/70 bg-white p-6 space-y-4">
        <div className="flex gap-2">
          <SkeletonBlock className="h-6 w-20 rounded-lg" />
          <SkeletonBlock className="h-6 w-24 rounded-full" />
        </div>
        <SkeletonBlock className="h-7 w-2/3 rounded-xl" />
        <SkeletonBlock className="h-4 w-1/3 rounded-lg" />
      </div>
      <div className="rounded-3xl border border-slate-200/70 bg-white p-6 space-y-4">
        <SkeletonBlock className="h-24 w-full rounded-2xl" />
        <SkeletonBlock className="h-24 w-5/6 rounded-2xl" />
        <SkeletonBlock className="h-24 w-full rounded-2xl" />
      </div>
    </div>
  );
}

export function WebsiteSkeleton() {
  return (
    <div className="min-h-screen bg-[#f8faf9]">
      <div className="border-b border-slate-200/70 bg-white/85 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-11 w-11 rounded-2xl" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-4 w-32 rounded-lg" />
              <SkeletonBlock className="h-2.5 w-24 rounded-md" />
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <SkeletonBlock className="h-9 w-20 rounded-xl" />
            <SkeletonBlock className="h-9 w-28 rounded-xl" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <SkeletonBlock className="h-7 w-64 rounded-full" />
            <SkeletonBlock className="h-12 w-full rounded-2xl" />
            <SkeletonBlock className="h-20 w-full rounded-2xl" />
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[28px] bg-[#071713] p-6 shadow-xl">
              <SkeletonBlock dark className="h-60 w-full rounded-2xl" />
              <SkeletonBlock dark className="-mt-8 h-48 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <SkeletonBlock className="h-7 w-64 rounded-xl" />
          <SkeletonBlock className="h-4 w-96 max-w-full rounded-lg" />
        </div>
        <SkeletonBlock className="h-10 w-48 rounded-2xl" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SkeletonBlock className="h-28 rounded-3xl border border-slate-200/70 bg-white" />
        <SkeletonBlock className="h-28 rounded-3xl border border-slate-200/70 bg-white" />
        <SkeletonBlock className="h-28 rounded-3xl border border-slate-200/70 bg-white" />
        <SkeletonBlock className="h-28 rounded-3xl border border-slate-200/70 bg-white" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <SkeletonBlock className="h-80 rounded-3xl lg:col-span-8" />
        <SkeletonBlock className="h-80 rounded-3xl lg:col-span-4" />
      </div>
    </div>
  );
}

export function SuperAdminSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <SkeletonBlock className="h-7 w-64 rounded-xl" />
          <SkeletonBlock className="h-4 w-96 max-w-full rounded-lg" />
        </div>
        <SkeletonBlock className="h-10 w-44 rounded-2xl" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SkeletonBlock className="h-28 rounded-3xl border border-slate-200/70 bg-white" />
        <SkeletonBlock className="h-28 rounded-3xl border border-slate-200/70 bg-white" />
        <SkeletonBlock className="h-28 rounded-3xl border border-slate-200/70 bg-white" />
        <SkeletonBlock className="h-28 rounded-3xl border border-slate-200/70 bg-white" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <SkeletonBlock className="h-80 rounded-3xl border border-slate-200/70 lg:col-span-7" />
        <SkeletonBlock className="h-80 rounded-3xl border border-slate-200/70 lg:col-span-5" />
      </div>
    </div>
  );
}
