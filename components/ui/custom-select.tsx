"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Plus, Search, X } from "lucide-react";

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
    <div ref={containerRef} className="relative min-w-0 w-full">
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
          className={`absolute z-50 mt-2 w-full min-w-0 sm:min-w-[220px] overflow-hidden rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl transition-all ${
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
    <div ref={containerRef} className="relative min-w-0 w-full">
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

interface SmartRelationalSelectProps {
  label?: string;
  multiple?: boolean;
  value?: string;
  values?: string[];
  onChange?: (value: string) => void;
  onChangeMulti?: (values: string[]) => void;
  options: SelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  quickAddTitle?: string;
  quickAddLabelPlaceholder?: string;
  quickAddMetaPlaceholder?: string;
  quickAddButtonLabel?: string;
  onQuickAdd?: (input: { label: string; meta: string }) => SelectOption | void;
  hint?: string;
}

export function SmartRelationalSelect({
  label,
  multiple = false,
  value = "",
  values = [],
  onChange,
  onChangeMulti,
  options,
  placeholder = "Select record...",
  searchPlaceholder = "Search records...",
  quickAddTitle = "Quick Add Record",
  quickAddLabelPlaceholder = "Record name...",
  quickAddMetaPlaceholder = "Code / Badge (optional)",
  quickAddButtonLabel = "Add & Select",
  onQuickAdd,
  hint,
}: SmartRelationalSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [addingMode, setAddingMode] = useState(false);
  const [draftLabel, setDraftLabel] = useState("");
  const [draftMeta, setDraftMeta] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setAddingMode(false);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        setAddingMode(false);
      }
    }
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return options;
    const q = query.toLowerCase();
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.value.toLowerCase().includes(q) ||
        o.description?.toLowerCase().includes(q) ||
        o.badge?.toLowerCase().includes(q)
    );
  }, [options, query]);

  const selectedSingle = useMemo(
    () => (!multiple ? options.find((o) => o.value === value) : undefined),
    [multiple, options, value]
  );

  const toggleMulti = (val: string) => {
    if (!onChangeMulti) return;
    if (values.includes(val)) {
      onChangeMulti(values.filter((v) => v !== val));
    } else {
      onChangeMulti([...values, val]);
    }
  };

  const handleQuickCreate = () => {
    const cleanLabel = draftLabel.trim() || query.trim();
    if (!cleanLabel || !onQuickAdd) return;
    const created = onQuickAdd({ label: cleanLabel, meta: draftMeta.trim() });
    if (created) {
      if (multiple && onChangeMulti) {
        if (!values.includes(created.value)) {
          onChangeMulti([...values, created.value]);
        }
      } else if (!multiple && onChange) {
        onChange(created.value);
        setOpen(false);
      }
    }
    setDraftLabel("");
    setDraftMeta("");
    setQuery("");
    setAddingMode(false);
  };

  return (
    <div ref={containerRef} className="relative min-w-0 w-full">
      {label && (
        <label className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700">
          {label}
        </label>
      )}

      <div
        role="button"
        tabIndex={0}
        onClick={() => setOpen((p) => !p)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((p) => !p);
          }
        }}
        className={`flex min-h-[46px] w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 text-start transition-all cursor-pointer ${
          open
            ? "border-emerald-500 bg-white ring-4 ring-emerald-500/12 shadow-sm"
            : "border-slate-200/90 bg-white hover:border-emerald-300 shadow-2xs"
        }`}
      >
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
          {multiple ? (
            values.length === 0 ? (
              <span className="text-xs font-medium text-slate-400">{placeholder}</span>
            ) : (
              values.map((val) => {
                const opt = options.find((o) => o.value === val);
                return (
                  <span
                    key={val}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900"
                  >
                    <span className="truncate max-w-[180px]">{opt?.label ?? val}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMulti(val);
                      }}
                      className="text-emerald-700 hover:text-rose-600 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                );
              })
            )
          ) : selectedSingle ? (
            <div className="flex min-w-0 items-center gap-2">
              {selectedSingle.icon && (
                <span className="shrink-0 text-emerald-600">{selectedSingle.icon}</span>
              )}
              <span className="truncate text-xs font-bold text-slate-900">
                {selectedSingle.label}
              </span>
              {selectedSingle.badge && (
                <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                  {selectedSingle.badge}
                </span>
              )}
            </div>
          ) : (
            <span className="text-xs font-medium text-slate-400">{placeholder}</span>
          )}
        </div>

        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform ${
            open ? "rotate-180 text-emerald-600" : "text-slate-400"
          }`}
        />
      </div>

      {hint && !open && (
        <p className="mt-1 text-[11px] text-slate-500">{hint}</p>
      )}

      {open && (
        <div className="absolute z-50 mt-2 w-full min-w-0 sm:min-w-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 text-slate-900 shadow-2xl">
          {/* Search + Quick Add Header */}
          <div className="flex items-center gap-1.5 pb-2">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 ps-8 pe-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
                autoFocus
              />
            </div>

            {onQuickAdd && (
              <button
                type="button"
                onClick={() => {
                  setAddingMode((p) => !p);
                  if (!draftLabel && query.trim()) setDraftLabel(query.trim());
                }}
                title={quickAddTitle}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-[11px] font-extrabold text-emerald-900 transition hover:bg-emerald-100 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{quickAddTitle}</span>
              </button>
            )}
          </div>

          {/* Inline Quick Add Drawer */}
          {addingMode && onQuickAdd && (
            <div className="mb-2 space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5">
              <div className="flex items-center justify-between text-[11px] font-extrabold text-emerald-950">
                <span>{quickAddTitle}</span>
                <button
                  type="button"
                  onClick={() => setAddingMode(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="text"
                value={draftLabel}
                onChange={(e) => setDraftLabel(e.target.value)}
                placeholder={quickAddLabelPlaceholder}
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={draftMeta}
                  onChange={(e) => setDraftMeta(e.target.value)}
                  placeholder={quickAddMetaPlaceholder}
                  className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleQuickCreate}
                  className="shrink-0 rounded-lg bg-slate-950 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-slate-800 cursor-pointer"
                >
                  {quickAddButtonLabel}
                </button>
              </div>
            </div>
          )}

          {/* Records List */}
          <div className="max-h-52 space-y-0.5 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-slate-400">
                {onQuickAdd ? (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftLabel(query.trim());
                      setAddingMode(true);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 font-bold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>
                      {quickAddTitle}: {query.trim()}
                    </span>
                  </button>
                ) : (
                  "—"
                )}
              </div>
            ) : (
              filtered.map((opt) => {
                const isSelected = multiple
                  ? values.includes(opt.value)
                  : opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      if (multiple) {
                        toggleMulti(opt.value);
                      } else if (onChange) {
                        onChange(opt.value);
                        setOpen(false);
                        setQuery("");
                      }
                    }}
                    className={`flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2 text-start transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-emerald-50 text-emerald-950"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate text-xs font-bold">{opt.label}</span>
                        {opt.badge && (
                          <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                            {opt.badge}
                          </span>
                        )}
                      </div>
                      {opt.description && (
                        <p className="mt-0.5 truncate text-[11px] text-slate-500">
                          {opt.description}
                        </p>
                      )}
                    </div>
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center ${
                        multiple ? "rounded-md" : "rounded-full"
                      } ${
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "border border-slate-300"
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
