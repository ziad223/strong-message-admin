"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";

export function usePaginatedList<T>(items: T[], initialPageSize = 5) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [isLoading, setIsLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerLoad = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsLoading(true);
    timerRef.current = setTimeout(() => setIsLoading(false), 180);
  };

  const changePage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === safePage) return;
    setPage(clamped);
    triggerLoad();
  };

  const changePageSize = (nextSize: number) => {
    setPageSize(nextSize);
    setPage(1);
    triggerLoad();
  };

  const pageItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, safePage, pageSize]);

  return {
    page: safePage,
    pageSize,
    totalItems,
    totalPages,
    pageItems,
    isLoading,
    setPage: changePage,
    setPageSize: changePageSize,
  };
}

interface PaginationBarProps {
  locale: Locale;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  pageSizeOptions?: number[];
}

export function PaginationBar({
  locale,
  page,
  pageSize,
  totalItems,
  totalPages,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 25, 50],
}: PaginationBarProps) {
  const isAr = locale === "ar";
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(totalItems, page * pageSize);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex min-w-0 flex-col items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-3.5 py-3.5 text-xs sm:flex-row sm:px-5">
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-slate-600 sm:justify-start sm:gap-3">
        <span>
          {isAr
            ? `عرض ${start.toLocaleString("en-US")}–${end.toLocaleString("en-US")} من أصل ${totalItems.toLocaleString("en-US")} سجل`
            : `Showing ${start.toLocaleString("en-US")}–${end.toLocaleString("en-US")} of ${totalItems.toLocaleString("en-US")} records`}
        </span>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span className="text-[11px] text-slate-400">
            {isAr ? "لكل صفحة:" : "Per page:"}
          </span>
          <div className="w-20">
            <CustomSelect
              size="sm"
              value={String(pageSize)}
              onChange={(v) => onPageSizeChange(Number(v))}
              options={pageSizeOptions.map((n) => ({
                value: String(n),
                label: String(n),
              }))}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex h-8 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span className="hidden sm:inline">{isAr ? "السابق" : "Prev"}</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-1">
          {pages.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`h-8 min-w-[32px] rounded-xl px-2 font-mono text-xs font-bold transition cursor-pointer ${
                p === page
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-emerald-50"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex h-8 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <span className="hidden sm:inline">{isAr ? "التالي" : "Next"}</span>
          <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
