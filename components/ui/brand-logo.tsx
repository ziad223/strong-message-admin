import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";

interface BrandLogoProps {
  locale: Locale;
  subtitle?: string;
  dark?: boolean;
  href?: string;
}

export function BrandLogo({ locale, subtitle, dark = false, href }: BrandLogoProps) {
  const targetHref = href ?? `/${locale}`;

  return (
    <Link href={targetHref} className="group inline-flex min-w-0 items-center gap-2.5 sm:gap-3 focus:outline-none">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0b3b2e] via-[#06281f] to-[#031510] shadow-lg shadow-emerald-950/25 ring-1 ring-emerald-400/30 transition-all duration-300 group-hover:scale-105 group-hover:ring-emerald-400/60">
        <svg viewBox="0 0 64 64" fill="none" className="h-8 w-8" aria-hidden="true">
          <defs>
            <linearGradient id="sm-logo-top" x1="14" y1="14" x2="48" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <linearGradient id="sm-logo-btm" x1="16" y1="30" x2="49" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <path
            d="M16 21C16 17.686 18.686 15 22 15H42C45.314 15 48 17.686 48 21V25.5C48 27.6 46.7 29.4 44.7 30.1L27.5 36.2C24.4 37.3 21.1 35 21.1 31.7V25.5L16 21Z"
            fill="url(#sm-logo-top)"
          />
          <path
            d="M48 33.5V39C48 42.314 45.314 45 42 45H27.2L17.8 51.4C16.7 52.15 15.2 51.36 15.2 50.03V39.2C15.2 36.9 16.7 34.8 18.9 34.1L37.4 28.1C41.8 26.7 48 29.2 48 33.5Z"
            fill="url(#sm-logo-btm)"
            fillOpacity="0.92"
          />
          <path
            d="M23 24H37"
            stroke="#ECFDF5"
            strokeOpacity="0.88"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute -top-0.5 -end-0.5 h-3 w-3 rounded-full border-2 border-[#06281f] bg-amber-400 shadow-xs" />
      </div>

      <div className="flex min-w-0 flex-col leading-none">
        <div className="flex items-center gap-1.5" dir="ltr">
          <span className={`text-[17px] font-extrabold tracking-tight ${dark ? "text-white" : "text-slate-950"}`}>
            Store
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
              Message
            </span>
          </span>
          <span
            className={`rounded-md px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
              dark
                ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30"
                : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20"
            }`}
          >
            API
          </span>
        </div>
        {subtitle && (
          <span
            className={`mt-1 max-w-[140px] truncate text-[10px] font-semibold sm:max-w-none sm:text-[11px] ${
              dark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </Link>
  );
}
