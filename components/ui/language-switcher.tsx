"use client";

import { usePathname, useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  dark?: boolean;
}

export function LanguageSwitcher({ locale, label, dark = false }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();
  const targetLocale: Locale = locale === "ar" ? "en" : "ar";

  const handleSwitch = () => {
    document.cookie = `store_message_locale=${targetLocale}; path=/; max-age=31536000; samesite=lax`;
    const segments = pathname.split("/");
    if (segments[1] === "ar" || segments[1] === "en") {
      segments[1] = targetLocale;
      router.push(segments.join("/") || `/${targetLocale}`);
    } else {
      router.push(`/${targetLocale}${pathname}`);
    }
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
        dark
          ? "bg-white/8 text-slate-200 ring-1 ring-white/15 hover:bg-white/15 hover:text-white"
          : "bg-white text-slate-700 ring-1 ring-slate-200 shadow-xs hover:bg-emerald-50 hover:text-emerald-700 hover:ring-emerald-300"
      }`}
      aria-label={`Switch language to ${label}`}
    >
      <Languages className="h-3.5 w-3.5 text-emerald-500" />
      <span>{label}</span>
    </button>
  );
}
