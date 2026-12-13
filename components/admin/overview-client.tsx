"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Calendar,
  CheckCircle2,
  Inbox,
  Megaphone,
  Send,
  Zap,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import { StatusBadge } from "@/components/ui/custom-fields";

interface OverviewClientProps {
  locale: Locale;
  dict: Dictionary;
}

const CHART_DATA: Record<string, Array<{ day: string; inbound: number; outbound: number }>> = {
  "24h": [
    { day: "00:00", inbound: 28, outbound: 54 },
    { day: "04:00", inbound: 18, outbound: 36 },
    { day: "08:00", inbound: 52, outbound: 78 },
    { day: "12:00", inbound: 84, outbound: 95 },
    { day: "16:00", inbound: 76, outbound: 88 },
    { day: "20:00", inbound: 64, outbound: 92 },
    { day: "23:59", inbound: 45, outbound: 69 },
  ],
  "7d": [
    { day: "Sat", inbound: 48, outbound: 72 },
    { day: "Sun", inbound: 62, outbound: 85 },
    { day: "Mon", inbound: 74, outbound: 92 },
    { day: "Tue", inbound: 59, outbound: 80 },
    { day: "Wed", inbound: 86, outbound: 98 },
    { day: "Thu", inbound: 79, outbound: 94 },
    { day: "Fri", inbound: 55, outbound: 76 },
  ],
  "30d": [
    { day: "W1", inbound: 64, outbound: 82 },
    { day: "W2", inbound: 71, outbound: 89 },
    { day: "W3", inbound: 78, outbound: 95 },
    { day: "W4", inbound: 90, outbound: 100 },
    { day: "W5", inbound: 84, outbound: 93 },
    { day: "W6", inbound: 73, outbound: 88 },
    { day: "W7", inbound: 92, outbound: 99 },
  ],
  "90d": [
    { day: "Oct", inbound: 60, outbound: 78 },
    { day: "Nov", inbound: 76, outbound: 91 },
    { day: "Dec", inbound: 94, outbound: 100 },
    { day: "Jan", inbound: 82, outbound: 88 },
    { day: "Feb", inbound: 79, outbound: 86 },
    { day: "Mar", inbound: 88, outbound: 95 },
    { day: "Now", inbound: 95, outbound: 99 },
  ],
};

export function OverviewClient({ locale, dict }: OverviewClientProps) {
  const [range, setRange] = useState("7d");
  const bars = CHART_DATA[range] ?? CHART_DATA["7d"];

  const rangeOptions = dict.admin.overview.ranges.map((r) => ({
    value: r.value,
    label: r.label,
    icon: <Calendar className="h-3.5 w-3.5" />,
  }));

  const webhookLogs = [
    {
      event: "message.status.read",
      target: "+966 50 918 4421",
      latency: "34ms",
      time: "14:22:08",
    },
    {
      event: "order.checkout.abandoned",
      target: "Salla #SM-9041",
      latency: "41ms",
      time: "14:20:49",
    },
    {
      event: "template.approved",
      target: "ramadan_vip_flash_v2",
      latency: "18ms",
      time: "14:15:12",
    },
    {
      event: "message.received",
      target: "+971 52 773 1900",
      latency: "29ms",
      time: "14:11:37",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950">
            {dict.admin.overview.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{dict.admin.overview.subtitle}</p>
        </div>
        <div className="w-full sm:w-56">
          <CustomSelect
            value={range}
            onChange={setRange}
            options={rangeOptions}
            size="sm"
          />
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dict.admin.overview.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-emerald-300"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">{kpi.label}</span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700">
                {kpi.delta}
              </span>
            </div>
            <div className="mt-3 font-mono text-2xl font-extrabold text-slate-950">
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      {/* Main Analytics + Webhook Stream */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-slate-950">
                {dict.admin.overview.chartTitle}
              </h2>
              <p className="text-xs text-slate-500">{dict.admin.overview.chartSubtitle}</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                {locale === "ar" ? "صادر" : "Outbound"}
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-sm bg-slate-900" />
                {locale === "ar" ? "وارد" : "Inbound"}
              </span>
            </div>
          </div>

          <div className="mt-8 grid h-56 grid-cols-7 items-end gap-1.5 sm:gap-5">
            {bars.map((bar) => (
              <div key={bar.day} className="flex h-full flex-col items-center justify-end gap-2">
                <div className="flex h-full w-full items-end justify-center gap-1 sm:gap-1.5">
                  <div
                    style={{ height: `${bar.inbound}%` }}
                    className="w-2.5 rounded-t-lg bg-slate-900 transition-all duration-500 sm:w-4"
                  />
                  <div
                    style={{ height: `${bar.outbound}%` }}
                    className="w-2.5 rounded-t-lg bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-500 sm:w-4"
                  />
                </div>
                <span className="font-mono text-[11px] font-medium text-slate-500">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between gap-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-950">
                {dict.admin.overview.recentWebhooksTitle}
              </h2>
              <StatusBadge tone="emerald" pulse>
                Live
              </StatusBadge>
            </div>

            <div className="mt-4 space-y-2.5">
              {webhookLogs.map((log) => (
                <div
                  key={`${log.event}-${log.time}`}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="truncate font-mono text-[11px] font-bold text-slate-800">
                      {log.event}
                    </div>
                    <div dir="ltr" className="truncate text-[11px] text-slate-500">
                      {log.target}
                    </div>
                  </div>
                  <div className="text-end shrink-0">
                    <div className="font-mono text-[11px] font-semibold text-emerald-600">
                      {log.latency}
                    </div>
                    <div className="font-mono text-[10px] text-slate-400">{log.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              {dict.admin.overview.quickActionsTitle}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href={`/${locale}/inbox`}
                className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
              >
                <span className="flex items-center gap-1.5">
                  <Inbox className="h-3.5 w-3.5" />
                  {dict.admin.nav.inbox}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/${locale}/campaigns`}
                className="flex items-center justify-between rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-200"
              >
                <span className="flex items-center gap-1.5">
                  <Megaphone className="h-3.5 w-3.5" />
                  {dict.admin.nav.campaigns}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/${locale}/flows`}
                className="flex items-center justify-between rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-200"
              >
                <span className="flex items-center gap-1.5">
                  <Bot className="h-3.5 w-3.5" />
                  {dict.admin.nav.flows}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/${locale}/developers`}
                className="flex items-center justify-between rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-200"
              >
                <span className="flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5" />
                  API
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Meta Verification Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-950 via-slate-950 to-teal-950 px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold">
              {locale === "ar"
                ? "حالة المراسلة لدى Meta: جودة عالية (100K/يوم)"
                : "Meta Messaging Tier: High Quality (100K/day)"}
            </div>
            <div className="text-xs text-slate-300">
              {locale === "ar"
                ? "نسبة الحظر < 0.02% • جميع القوالب التسويقية نشطة"
                : "Block rate < 0.02% • All marketing templates active"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
          <CheckCircle2 className="h-4 w-4" />
          <span>WABA ID: 492019482716</span>
          <Send className="ms-2 h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );
}
