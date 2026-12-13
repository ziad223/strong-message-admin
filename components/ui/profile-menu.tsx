"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getWebsiteUrl } from "@/lib/app-urls";
import {
  Bell,
  ChevronDown,
  ExternalLink,
  KeyRound,
  LogOut,
  Settings,
  User,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { StatusBadge } from "@/components/ui/custom-fields";
import { usePlatformConfig } from "@/lib/platform-config";

interface ProfileMenuProps {
  locale: Locale;
  variant: "admin" | "super-admin";
}

export function NotificationsMenu({
  locale,
}: {
  locale: Locale;
  variant?: "admin" | "super-admin";
  dark?: boolean;
}) {
  const isAr = locale === "ar";
  const href = `/${locale}/notifications`;

  return (
    <Link
      href={href}
      aria-label={isAr ? "مركز الإشعارات" : "Notifications Center"}
      title={isAr ? "مركز الإشعارات" : "Notifications Center"}
      className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-2xs transition hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700"
    >
      <Bell className="h-4 w-4" />
      <span className="absolute top-1.5 end-1.5 h-2 w-2 rounded-full bg-amber-400 ring-2 ring-white" />
    </Link>
  );
}

export function ProfileMenu({ locale, variant }: ProfileMenuProps) {
  const isAr = locale === "ar";
  const isSuper = variant === "super-admin";
  const router = useRouter();
  const [config] = usePlatformConfig();
  const avatarUrl = isSuper ? config.superAdminAvatar : config.adminAvatar;

  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const fullName = isSuper
    ? isAr
      ? "طارق المنصور"
      : "Tariq Al-Mansoor"
    : isAr
      ? "سارة المنصور"
      : "Sarah Al-Mansoor";

  const email = isSuper ? "root@storemessage.net" : "sarah@nukhba.sa";
  const initials = isSuper ? "ROOT" : "SA";
  const roleLabel = isSuper
    ? isAr
      ? "صلاحية عليا • ROOT"
      : "Root Operator"
    : isAr
      ? "مالك مساحة العمل"
      : "Workspace Owner";

  const profileHref = `/${locale}/profile`;

  const settingsHref = isSuper ? `/${locale}/gateways` : `/${locale}/settings`;

  const securityHref = isSuper ? `/${locale}/audit` : `/${locale}/developers`;

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1 pe-2.5 shadow-2xs transition hover:border-emerald-300 cursor-pointer"
      >
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-xl text-[11px] font-extrabold shadow-xs ${
            isSuper
              ? "bg-gradient-to-br from-slate-900 to-emerald-800 text-amber-300"
              : "bg-gradient-to-br from-emerald-600 to-teal-700 text-white"
          }`}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatarUrl} alt={fullName} className="h-full w-full object-cover" />
          ) : (
            initials
          )}
        </span>
        <span className="hidden text-start sm:block">
          <span className="block max-w-[110px] truncate text-xs font-bold leading-tight text-slate-900">
            {fullName}
          </span>
          <span className="block text-[10px] font-semibold text-emerald-600">
            {roleLabel}
          </span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
            open ? "rotate-180 text-emerald-600" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute end-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-2 text-slate-900 shadow-2xl backdrop-blur-xl">
          <div className="mb-2 rounded-xl bg-slate-50 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-extrabold">{fullName}</span>
              <StatusBadge tone="emerald" pulse>
                {isAr ? "متصل" : "Online"}
              </StatusBadge>
            </div>
            <div className="mt-1 truncate font-mono text-[11px] text-slate-500">
              {email}
            </div>
          </div>

          <div className="space-y-0.5">
            <Link
              href={profileHref}
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-900"
            >
              <User className="h-4 w-4 text-emerald-600" />
              <span>{isAr ? "الملف الشخصي والحساب" : "Profile & Account"}</span>
            </Link>

            <Link
              href={settingsHref}
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-900"
            >
              <Settings className="h-4 w-4 text-emerald-600" />
              <span>
                {isSuper
                  ? isAr
                    ? "إعدادات البوابات"
                    : "Gateway Settings"
                  : isAr
                    ? "إعدادات القناة والملف"
                    : "Channel Settings"}
              </span>
            </Link>

            <Link
              href={securityHref}
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-900"
            >
              <KeyRound className="h-4 w-4 text-emerald-600" />
              <span>
                {isSuper
                  ? isAr
                    ? "سجل الأمان والتدقيق"
                    : "Security Audit Log"
                  : isAr
                    ? "مفاتيح API و Webhooks"
                    : "API Keys & Security"}
              </span>
            </Link>

            <a
              href={getWebsiteUrl(locale)}
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-900"
            >
              <ExternalLink className="h-4 w-4 text-slate-400" />
              <span>{isAr ? "الانتقال للموقع العام" : "Visit Public Website"}</span>
            </a>
          </div>

          <div className="my-1.5 border-t border-slate-100" />

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              router.push(`/${locale}/login`);
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold text-rose-600 transition hover:bg-rose-50 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>{isAr ? "تسجيل الخروج" : "Sign Out"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
