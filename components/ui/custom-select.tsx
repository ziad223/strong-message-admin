"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  badge?: string;
  icon?: React.ReactNode;
}

interface CustomSelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  hint?: string;
  dark?: boolean;
  size?: "sm" | "md";
  leadingIcon?: React.ReactNode;
}

export function CustomSelect({
  label,
  value,
  onChange,
  options,
  placeholder = "Select...",
  searchable = false,
  searchPlaceholder = "Search...",
  hint,
  dark = false,
  size = "md",
  leadingIcon,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return options;
    const q = query.toLowerCase();
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.description?.toLowerCase().includes(q) ||
        opt.badge?.toLowerCase().includes(q)
    );
  }, [options, query]);

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const triggerClasses = dark
    ? `w-full flex items-center justify-between gap-2 rounded-2xl border transition-all duration-200 cursor-pointer ${
        size === "sm" ? "px-3 py-2 text-xs" : "px-4 py-3 text-sm"
      } ${
        open
          ? "border-emerald-400/70 bg-slate-900 text-white ring-4 ring-emerald-500/15"
          : "border-white/12 bg-slate-900/80 text-slate-100 hover:border-white/25"
      }`
    : `w-full flex items-center justify-between gap-2 rounded-2xl border transition-all duration-200 cursor-pointer ${
        size === "sm" ? "px-3 py-2 text-xs" : "px-4 py-3 text-sm"
      } ${
        open
          ? "border-emerald-500 bg-white text-slate-950 ring-4 ring-emerald-500/12 shadow-sm"
          : "border-slate-200/90 bg-white text-slate-900 shadow-2xs hover:border-emerald-300"
      }`;

  return (
    <div ref={containerRef} className="relative w-full">
      {label && (
        <label
          className={`mb-1.5 block text-xs font-semibold tracking-wide ${
            dark ? "text-slate-300" : "text-slate-700"
          }`}
        >
          {label}
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={triggerClasses}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {(selected?.icon || leadingIcon) && (
            <span className="shrink-0 text-emerald-500">
              {selected?.icon ?? leadingIcon}
            </span>
          )}
          <span
            className={`truncate font-medium ${
              selected
                ? dark
                  ? "text-white"
                  : "text-slate-900"
                : dark
                  ? "text-slate-400"
                  : "text-slate-400"
            }`}
          >
            {selected ? selected.label : placeholder}
          </span>
          {selected?.badge && (
            <span
              className={`hidden sm:inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                dark
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15"
              }`}
            >
              {selected.badge}
            </span>
          )}
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-emerald-500" : "text-slate-400"
          }`}
        />
      </button>

      {hint && !open && (
        <p className={`mt-1.5 text-[11px] ${dark ? "text-slate-400" : "text-slate-500"}`}>
          {hint}
        </p>
      )}

      {open && (
        <div
          className={`absolute z-50 mt-2 w-full min-w-[220px] overflow-hidden rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl transition-all ${
            dark
              ? "border-white/15 bg-slate-900/95 text-slate-100 shadow-black/60"
              : "border-slate-200/90 bg-white/95 text-slate-900 shadow-emerald-950/10"
          }`}
        >
          {searchable && (
            <div className="relative mb-1.5 px-1 pt-1">
              <Search className="pointer-events-none absolute top-1/2 start-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className={`w-full rounded-xl border py-2 ps-8 pe-3 text-xs focus:outline-none ${
                  dark
                    ? "border-white/10 bg-slate-800 text-white placeholder:text-slate-500 focus:border-emerald-400"
                    : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white"
                }`}
                autoFocus
              />
            </div>
          )}

          <div className="max-h-60 overflow-y-auto space-y-0.5">
            {filtered.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-slate-400">
                —
              </div>
            ) : (
              filtered.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                      setQuery("");
                    }}
                    className={`flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2.5 text-start transition-colors cursor-pointer ${
                      isSelected
                        ? dark
                          ? "bg-emerald-500/20 text-emerald-200"
                          : "bg-emerald-50 text-emerald-900"
                        : dark
                          ? "hover:bg-white/6 text-slate-200"
                          : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      {opt.icon && (
                        <span className="mt-0.5 shrink-0 text-emerald-500">
                          {opt.icon}
                        </span>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-xs font-semibold">
                            {opt.label}
                          </span>
                          {opt.badge && (
                            <span
                              className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                                dark
                                  ? "bg-white/10 text-emerald-300"
                                  : "bg-emerald-100/80 text-emerald-800"
                              }`}
                            >
                              {opt.badge}
                            </span>
                          )}
                        </div>
                        {opt.description && (
                          <p
                            className={`mt-0.5 text-[11px] leading-snug ${
                              dark ? "text-slate-400" : "text-slate-500"
                            }`}
                          >
                            {opt.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        isSelected
                          ? "bg-emerald-500 text-white"
                          : "border border-slate-300/40"
                      }`}
                    >
                      {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface MultiSelectProps {
  label?: string;
  values: string[];
  onChange: (values: string[]) => void;
  options: SelectOption[];
  placeholder?: string;
  dark?: boolean;
}

export function MultiSelect({
  label,
  values,
  onChange,
  options,
  placeholder = "Select items...",
  dark = false,
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const toggleValue = (val: string) => {
    if (values.includes(val)) {
      onChange(values.filter((v) => v !== val));
    } else {
      onChange([...values, val]);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {label && (
        <label
          className={`mb-1.5 block text-xs font-semibold ${
            dark ? "text-slate-300" : "text-slate-700"
          }`}
        >
          {label}
        </label>
      )}
      <div
        onClick={() => setOpen((p) => !p)}
        className={`flex min-h-[46px] flex-wrap items-center justify-between gap-2 rounded-2xl border px-3 py-2 transition-all cursor-pointer ${
          dark
            ? open
              ? "border-emerald-400/70 bg-slate-900 ring-4 ring-emerald-500/15"
              : "border-white/12 bg-slate-900/80 hover:border-white/25"
            : open
              ? "border-emerald-500 bg-white ring-4 ring-emerald-500/12"
              : "border-slate-200 bg-white hover:border-emerald-300"
        }`}
      >
        <div className="flex flex-wrap gap-1.5">
          {values.length === 0 ? (
            <span className="px-1 text-sm text-slate-400">{placeholder}</span>
          ) : (
            values.map((val) => {
              const opt = options.find((o) => o.value === val);
              return (
                <span
                  key={val}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium ${
                    dark
                      ? "bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/25"
                      : "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600/20"
                  }`}
                >
                  <span className="font-mono text-[11px]">{opt?.label ?? val}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleValue(val);
                    }}
                    className="hover:text-rose-500 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              );
            })
          )}
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
            open ? "rotate-180 text-emerald-500" : ""
          }`}
        />
      </div>

      {open && (
        <div
          className={`absolute z-50 mt-2 w-full rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl ${
            dark
              ? "border-white/15 bg-slate-900/95 text-slate-100"
              : "border-slate-200 bg-white/95 text-slate-900"
          }`}
        >
          <div className="max-h-56 overflow-y-auto space-y-0.5">
            {options.map((opt) => {
              const active = values.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => toggleValue(opt.value)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-start text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? dark
                        ? "bg-emerald-500/20 text-emerald-200"
                        : "bg-emerald-50 text-emerald-900"
                      : dark
                        ? "hover:bg-white/6 text-slate-300"
                        : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <div>
                    <div className="font-mono font-semibold">{opt.label}</div>
                    {opt.description && (
                      <div className="text-[11px] text-slate-400">{opt.description}</div>
                    )}
                  </div>
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-md ${
                      active
                        ? "bg-emerald-500 text-white"
                        : "border border-slate-300/50"
                    }`}
                  >
                    {active && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
