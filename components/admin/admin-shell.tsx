"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Bot,
  Code2,
  CreditCard,
  ExternalLink,
  FileText,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  Megaphone,
  Menu,
  ScrollText,
  Settings,
  UserCircle,
  Users,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { NotificationsMenu, ProfileMenu } from "@/components/ui/profile-menu";
import { StatusBadge } from "@/components/ui/custom-fields";
import { getWebsiteUrl } from "@/lib/app-urls";

interface AdminShellProps {
  locale: Locale;
  dict: Dictionary;
  children: React.ReactNode;
}

export function AdminShell({ locale, dict, children }: AdminShellProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAuthPage =
    pathname.endsWith("/login") || pathname.endsWith("/forgot-password");
  if (isAuthPage) {
    return <>{children}</>;
  }

  const navItems = [
    { href: `/${locale}`, label: dict.admin.nav.overview, icon: LayoutDashboard, exact: true },
    { href: `/${locale}/inbox`, label: dict.admin.nav.inbox, icon: Inbox, badge: "12" },
    {
      href: `/${locale}/contacts`,
      label: locale === "ar" ? "الجمهور و CRM" : "Contacts & CRM",
      icon: Users,
    },
    { href: `/${locale}/campaigns`, label: dict.admin.nav.campaigns, icon: Megaphone },
    { href: `/${locale}/templates`, label: dict.admin.nav.templates, icon: FileText },
    { href: `/${locale}/flows`, label: dict.admin.nav.flows, icon: Bot },
    { href: `/${locale}/developers`, label: dict.admin.nav.developers, icon: Code2 },
    {
      href: `/${locale}/users`,
      label: locale === "ar" ? "المستخدمون والصلاحيات" : "Users & Roles",
      icon: Users,
    },
    {
      href: `/${locale}/billing`,
      label: locale === "ar" ? "الرصيد والفواتير" : "Billing & Wallet",
      icon: CreditCard,
    },
    {
      href: `/${locale}/support`,
      label: locale === "ar" ? "الدعم الفني" : "Support Desk",
      icon: LifeBuoy,
    },
    {
      href: `/${locale}/audit`,
      label: locale === "ar" ? "سجل التدقيق والأمان" : "Security Audit Log",
      icon: ScrollText,
    },
    {
      href: `/${locale}/notifications`,
      label: locale === "ar" ? "الإشعارات الأساسية" : "Notifications",
      icon: Bell,
      badge: "4",
    },
    { href: `/${locale}/settings`, label: dict.admin.nav.settings, icon: Settings },
    {
      href: `/${locale}/profile`,
      label: locale === "ar" ? "البروفايل والباقة والنظام" : "Profile, Plan & Health",
      icon: UserCircle,
    },
  ];

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="px-2 pb-5">
          <BrandLogo locale={locale} subtitle={dict.admin.brandSub} />
        </div>

        {/* Connected WABA Pill */}
        <div className="mb-5 rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 to-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
              {dict.admin.workspaceLabel}
            </span>
            <StatusBadge tone="emerald" pulse>
              {dict.common.status.connected}
            </StatusBadge>
          </div>
          <div className="mt-2 text-xs font-extrabold text-slate-900">
            {locale === "ar" ? "متجر نخبة العود" : "Nukhba Oud Store"}
          </div>
          <div dir="ltr" className="mt-0.5 font-mono text-[11px] text-slate-500">
            {dict.admin.wabaNumber}
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all ${
                  active
                    ? "bg-slate-950 text-white shadow-md shadow-slate-950/15"
                    : "text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-900"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 ${active ? "text-emerald-400" : "text-slate-400"}`}
                  />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      active
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-slate-200/80 pt-4">
        <a
          href={getWebsiteUrl(locale)}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
        >
          <span>{dict.common.portals.website}</span>
          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f7f5] text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-68 border-e border-slate-200/80 bg-white/95 backdrop-blur-xl lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 end-4 rounded-xl p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="min-w-0 overflow-x-hidden lg:ps-68">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/85 px-3 py-3 backdrop-blur-xl sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Meta Cloud API v21.0</span>
              <span className="text-slate-300">|</span>
              <span className="font-mono text-emerald-700">99.4% SLA</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <NotificationsMenu locale={locale} variant="admin" />
            <LanguageSwitcher locale={locale} label={dict.common.langSwitchLabel} />
            <ProfileMenu locale={locale} variant="admin" />
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl min-w-0 px-3 py-5 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
