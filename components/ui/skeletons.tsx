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

export function WebsiteSkeleton() {
  return (
    <div className="min-h-screen bg-[#f8faf9]">
      {/* Navbar Skeleton */}
      <div className="border-b border-slate-200/70 bg-white/85 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-11 w-11 rounded-2xl" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-4 w-32 rounded-lg" />
              <SkeletonBlock className="h-2.5 w-24 rounded-md" />
            </div>
          </div>
          <div className="hidden items-center gap-5 lg:flex">
            <SkeletonBlock className="h-3.5 w-16 rounded-md" />
            <SkeletonBlock className="h-3.5 w-20 rounded-md" />
            <SkeletonBlock className="h-3.5 w-16 rounded-md" />
            <SkeletonBlock className="h-3.5 w-16 rounded-md" />
          </div>
          <div className="flex items-center gap-2.5">
            <SkeletonBlock className="h-9 w-20 rounded-xl" />
            <SkeletonBlock className="h-9 w-28 rounded-xl" />
          </div>
        </div>
      </div>

      {/* Hero Skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <SkeletonBlock className="h-7 w-64 rounded-full" />
            <SkeletonBlock className="h-12 w-full rounded-2xl" />
            <SkeletonBlock className="h-12 w-4/5 rounded-2xl" />
            <SkeletonBlock className="h-20 w-full rounded-2xl" />
            <div className="flex gap-3 pt-2">
              <SkeletonBlock className="h-12 w-44 rounded-2xl" />
              <SkeletonBlock className="h-12 w-44 rounded-2xl" />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
              <SkeletonBlock className="h-20 rounded-2xl" />
              <SkeletonBlock className="h-20 rounded-2xl" />
              <SkeletonBlock className="h-20 rounded-2xl" />
              <SkeletonBlock className="h-20 rounded-2xl" />
            </div>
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
