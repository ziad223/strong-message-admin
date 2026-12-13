"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Copy, Eye, EyeOff } from "lucide-react";

interface PrecisionInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  leadingIcon?: React.ReactNode;
  trailingBadge?: string;
  dark?: boolean;
  mono?: boolean;
}

export function PrecisionInput({
  label,
  hint,
  leadingIcon,
  trailingBadge,
  dark = false,
  mono = false,
  className = "",
  ...props
}: PrecisionInputProps) {
  return (
    <div className="min-w-0 w-full">
      {label && (
        <label
          className={`mb-1.5 block text-xs font-semibold tracking-wide ${
            dark ? "text-slate-300" : "text-slate-700"
          }`}
        >
          {label}
        </label>
      )}
      <div className="relative flex min-w-0 w-full items-center">
        {leadingIcon && (
          <span className="pointer-events-none absolute start-3.5 text-slate-400">
            {leadingIcon}
          </span>
        )}
        <input
          {...props}
          className={`min-w-0 w-full rounded-2xl border py-3 text-sm transition-all duration-200 focus:outline-none ${
            leadingIcon ? "ps-10" : "ps-4"
          } ${trailingBadge ? "pe-20" : "pe-4"} ${
            mono ? "font-mono text-xs" : ""
          } ${
            dark
              ? "border-white/12 bg-slate-900/80 text-white placeholder:text-slate-500 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/15"
              : "border-slate-200/90 bg-white text-slate-900 shadow-2xs placeholder:text-slate-400 hover:border-emerald-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/12"
          } ${className}`}
        />
        {trailingBadge && (
          <span
            className={`pointer-events-none absolute end-3 rounded-lg px-2 py-1 text-[10px] font-semibold ${
              dark
                ? "bg-white/10 text-emerald-300"
                : "bg-emerald-50 text-emerald-700"
            }`}
          >
            {trailingBadge}
          </span>
        )}
      </div>
      {hint && (
        <p className={`mt-1.5 text-[11px] ${dark ? "text-slate-400" : "text-slate-500"}`}>
          {hint}
        </p>
      )}
    </div>
  );
}

const COUNTRY_CODES = [
  { code: "+966", flag: "🇸🇦", name: "SA" },
  { code: "+971", flag: "🇦🇪", name: "AE" },
  { code: "+20", flag: "🇪🇬", name: "EG" },
  { code: "+965", flag: "🇰🇼", name: "KW" },
  { code: "+974", flag: "🇶🇦", name: "QA" },
  { code: "+973", flag: "🇧🇭", name: "BH" },
  { code: "+962", flag: "🇯🇴", name: "JO" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+1", flag: "🇺🇸", name: "US" },
];

interface PhoneCodeInputProps {
  label?: string;
  countryCode: string;
  onCountryCodeChange: (code: string) => void;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  dark?: boolean;
}

export function PhoneCodeInput({
  label,
  countryCode,
  onCountryCodeChange,
  value,
  onChange,
  placeholder = "55 842 9010",
  dark = false,
}: PhoneCodeInputProps) {
  const [open, setOpen] = useState(false);
  const current =
    COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  return (
    <div className="relative min-w-0 w-full">
      {label && (
        <label
          className={`mb-1.5 block text-xs font-semibold tracking-wide ${
            dark ? "text-slate-300" : "text-slate-700"
          }`}
        >
          {label}
        </label>
      )}
      <div
        dir="ltr"
        className={`flex min-w-0 w-full items-center rounded-2xl border transition-all duration-200 focus-within:ring-4 ${
          dark
            ? "border-white/12 bg-slate-900/80 focus-within:border-emerald-400 focus-within:ring-emerald-500/15"
            : "border-slate-200/90 bg-white shadow-2xs hover:border-emerald-300 focus-within:border-emerald-500 focus-within:ring-emerald-500/12"
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          className={`flex shrink-0 items-center gap-1.5 border-e px-3 py-3 text-xs font-semibold cursor-pointer ${
            dark
              ? "border-white/10 text-slate-200 hover:text-white"
              : "border-slate-200 text-slate-700 hover:text-emerald-700"
          }`}
        >
          <span className="text-base leading-none">{current.flag}</span>
          <span className="font-mono">{current.code}</span>
          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
        </button>

        <input
          type="tel"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`min-w-0 flex-1 bg-transparent px-3.5 py-3 font-mono text-sm focus:outline-none ${
            dark ? "text-white placeholder:text-slate-500" : "text-slate-900 placeholder:text-slate-400"
          }`}
        />
      </div>

      {open && (
        <div
          dir="ltr"
          className={`absolute start-0 z-50 mt-2 w-52 rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl ${
            dark
              ? "border-white/15 bg-slate-900/95 text-slate-100"
              : "border-slate-200 bg-white/95 text-slate-900"
          }`}
        >
          <div className="max-h-56 overflow-y-auto space-y-0.5">
            {COUNTRY_CODES.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  onCountryCodeChange(c.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium cursor-pointer ${
                  c.code === countryCode
                    ? dark
                      ? "bg-emerald-500/20 text-emerald-200"
                      : "bg-emerald-50 text-emerald-900"
                    : dark
                      ? "hover:bg-white/6"
                      : "hover:bg-slate-50"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-base">{c.flag}</span>
                  <span className="font-semibold">{c.name}</span>
                </span>
                <span className="font-mono text-slate-400">{c.code}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface PrecisionTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  dark?: boolean;
  maxChars?: number;
}

export function PrecisionTextarea({
  label,
  dark = false,
  maxChars,
  value,
  className = "",
  ...props
}: PrecisionTextareaProps) {
  const length = typeof value === "string" ? value.length : 0;
  return (
    <div className="min-w-0 w-full">
      <div className="mb-1.5 flex items-center justify-between">
        {label && (
          <label
            className={`text-xs font-semibold tracking-wide ${
              dark ? "text-slate-300" : "text-slate-700"
            }`}
          >
            {label}
          </label>
        )}
        {maxChars && (
          <span className="font-mono text-[11px] text-slate-400">
            {length}/{maxChars}
          </span>
        )}
      </div>
      <textarea
        value={value}
        {...props}
        className={`min-w-0 w-full rounded-2xl border p-3.5 text-sm leading-relaxed transition-all duration-200 focus:outline-none ${
          dark
            ? "border-white/12 bg-slate-900/80 text-white placeholder:text-slate-500 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/15"
            : "border-slate-200/90 bg-white text-slate-900 shadow-2xs placeholder:text-slate-400 hover:border-emerald-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/12"
        } ${className}`}
      />
    </div>
  );
}

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  dark?: boolean;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  dark = false,
}: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex min-w-0 w-full items-center justify-between gap-3 sm:gap-4 text-start cursor-pointer"
    >
      <span className="block min-w-0 flex-1">
        {label && (
          <span
            className={`block text-sm font-semibold ${
              dark ? "text-slate-100" : "text-slate-800"
            }`}
          >
            {label}
          </span>
        )}
        {description && (
          <span className={`mt-0.5 block text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>
            {description}
          </span>
        )}
      </span>
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
          checked
            ? "bg-emerald-500 shadow-inner shadow-emerald-700/30"
            : dark
              ? "bg-slate-700"
              : "bg-slate-200"
        }`}
      >
        <span
          className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
            checked ? "translate-x-5 rtl:-translate-x-5" : "translate-x-1 rtl:-translate-x-1"
          }`}
        />
      </span>
    </button>
  );
}

interface CopyFieldProps {
  label?: string;
  value: string;
  secret?: boolean;
  dark?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
}

export function CopyField({
  label,
  value,
  secret = false,
  dark = false,
  copyLabel = "Copy",
  copiedLabel = "Copied",
}: CopyFieldProps) {
  const [revealed, setRevealed] = useState(!secret);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="min-w-0 w-full">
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
        dir="ltr"
        className={`flex min-w-0 w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 ${
          dark
            ? "border-white/12 bg-slate-900/90 text-slate-200"
            : "border-slate-200 bg-slate-50/80 text-slate-800"
        }`}
      >
        <code className="min-w-0 flex-1 truncate font-mono text-xs">
          {revealed ? value : "••••••••••••••••••••••••••••••"}
        </code>
        <div className="flex shrink-0 items-center gap-1.5">
          {secret && (
            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              className={`rounded-xl p-1.5 transition-colors cursor-pointer ${
                dark ? "hover:bg-white/10 text-slate-400" : "hover:bg-slate-200/70 text-slate-500"
              }`}
              aria-label="Toggle secret"
            >
              {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition-all cursor-pointer ${
              copied
                ? "bg-emerald-500 text-white"
                : dark
                  ? "bg-white/10 text-slate-200 hover:bg-white/20"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-emerald-50 hover:text-emerald-700"
            }`}
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? copiedLabel : copyLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface StatusBadgeProps {
  tone?: "emerald" | "amber" | "rose" | "sky" | "slate";
  pulse?: boolean;
  children: React.ReactNode;
}

export function StatusBadge({
  tone = "emerald",
  pulse = false,
  children,
}: StatusBadgeProps) {
  const tones = {
    emerald: "bg-emerald-100 text-emerald-900 ring-emerald-600/25",
    amber: "bg-amber-100 text-amber-900 ring-amber-600/25",
    rose: "bg-rose-100 text-rose-900 ring-rose-600/25",
    sky: "bg-sky-100 text-sky-900 ring-sky-600/25",
    slate: "bg-slate-200/85 text-slate-800 ring-slate-400/30",
  };
  const dots = {
    emerald: "bg-emerald-600",
    amber: "bg-amber-600",
    rose: "bg-rose-600",
    sky: "bg-sky-600",
    slate: "bg-slate-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${tones[tone]}`}
    >
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span
            className={`animate-pulse-ring absolute inline-flex h-full w-full rounded-full ${dots[tone]}`}
          />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dots[tone]}`} />
      </span>
      {children}
    </span>
  );
}
