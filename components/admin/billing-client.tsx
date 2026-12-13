"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BellRing,
  CheckCircle2,
  CreditCard,
  Download,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import { PrecisionInput, StatusBadge } from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";
import { appendSecurityAudit } from "@/lib/audit-store";

interface RechargeAuditEntry {
  refId: string;
  amountSar: number;
  userName: string;
  userId: string;
  role: string;
  method: string;
  time: string;
}

export function BillingClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [walletBalance, setWalletBalance] = useState(3975);
  const [topUpChoice, setTopUpChoice] = useState("400");
  const [customAmount, setCustomAmount] = useState("750");
  const [auditAlert, setAuditAlert] = useState<{
    amount: number;
    refId: string;
    user: string;
    userId: string;
  } | null>(null);
  const sarUnit = isAr ? "ر.س" : "SAR";

  const [auditLogs, setAuditLogs] = useState<RechargeAuditEntry[]>([
    {
      refId: "AUD-RCG-901",
      amountSar: 400,
      userName: isAr ? "سارة المنصور" : "Sarah Al-Mansoor",
      userId: "USR-ADM-101",
      role: "Owner",
      method: "Mada •••• 4421",
      time: "2026-12-13 11:20",
    },
    {
      refId: "AUD-RCG-884",
      amountSar: 1500,
      userName: isAr ? "عمر الحربي" : "Omar Al-Harbi",
      userId: "USR-ADM-102",
      role: "Supervisor",
      method: "Apple Pay",
      time: "2026-11-28 16:05",
    },
  ]);

  const invoices = [
    {
      id: "INV-2026-12",
      date: "2026-12-01",
      item: isAr ? "باقة نمو الأعمال + رصيد محادثات" : "Growth Engine + Meta Wallet",
      amount: isAr ? "489 ر.س" : "489 SAR",
    },
    {
      id: "INV-2026-11",
      date: "2026-11-01",
      item: isAr ? "باقة نمو الأعمال الشهرية" : "Growth Engine Monthly Plan",
      amount: isAr ? "489 ر.س" : "489 SAR",
    },
    {
      id: "INV-2026-10",
      date: "2026-10-01",
      item: isAr ? "شحن رصيد رسائل تسويقية" : "Marketing Conversation Top-Up",
      amount: isAr ? "400 ر.س" : "400 SAR",
    },
  ];

  const handleTopUp = () => {
    const resolvedAmount =
      topUpChoice === "custom" ? Number(customAmount) : Number(topUpChoice);
    if (!Number.isFinite(resolvedAmount) || resolvedAmount <= 0) return;

    const refId = `AUD-RCG-${Math.floor(910 + Math.random() * 89)}`;
    const activeUser = isAr ? "سارة المنصور" : "Sarah Al-Mansoor";
    const activeUserId = "USR-ADM-101";

    setWalletBalance((b) => b + resolvedAmount);

    const newLog: RechargeAuditEntry = {
      refId,
      amountSar: resolvedAmount,
      userName: activeUser,
      userId: activeUserId,
      role: "Owner",
      method: "Mada •••• 4421",
      time: "2026-12-13 Now",
    };
    setAuditLogs((prev) => [newLog, ...prev]);
    setAuditAlert({
      amount: resolvedAmount,
      refId,
      user: activeUser,
      userId: activeUserId,
    });

    // Record to Security Audit Log (cleanly separated from operational notifications)
    appendSecurityAudit({
      category: "wallet_recharge",
      actorName: activeUser,
      actorUserId: activeUserId,
      actorRole: "Owner",
      actionAr: `شحن رصيد محفظة Meta بمبلغ +${resolvedAmount.toLocaleString("en-US")} ر.س (Mada •••• 4421)`,
      actionEn: `Recharged Meta wallet by +${resolvedAmount.toLocaleString("en-US")} SAR (Mada •••• 4421)`,
      target: refId,
    });

    setTimeout(() => setAuditAlert(null), 5000);
  };

  const auditPaging = usePaginatedList(auditLogs, 5);
  const invoicesPaging = usePaginatedList(invoices, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-950">
          {isAr ? "الاشتراك، رصيد Meta، والفواتير" : "Plan, Meta Wallet & Billing"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {isAr
            ? "تابع استهلاك المحادثات، اشحن بمبلغ ثابت أو مخصص، مع تسجيل أمني كامل لهوية من قام بالشحن."
            : "Track usage, recharge fixed or custom SAR amounts, and record full user security audit logs."}
        </p>
      </div>

      {/* Security Audit Notification Banner */}
      {auditAlert && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3.5 text-xs text-emerald-950 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <div>
              <div className="font-extrabold">
                {isAr
                  ? `تم شحن المحفظة بمبلغ ${auditAlert.amount.toLocaleString("en-US")} ر.س وتوثيق العملية أمنياً`
                  : `Wallet recharged +${auditAlert.amount.toLocaleString("en-US")} SAR & logged to security audit`}
              </div>
              <div className="mt-0.5 text-[11px] text-emerald-800">
                {isAr
                  ? `المنفّذ: ${auditAlert.user} (${auditAlert.userId}) • المرجع: ${auditAlert.refId}`
                  : `Actor: ${auditAlert.user} (${auditAlert.userId}) • Ref: ${auditAlert.refId}`}
              </div>
            </div>
          </div>
          <StatusBadge tone="emerald">
            <CheckCircle2 className="h-3 w-3" />
            {isAr ? "مُسجّل في التدقيق" : "Audit Recorded"}
          </StatusBadge>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Current Plan & Quota */}
        <div className="min-w-0 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-emerald-700">
                {isAr ? "الباقة الحالية" : "Current Plan"}
              </span>
              <h2 className="mt-1 text-xl font-extrabold text-slate-950">
                {isAr ? "نمو الأعمال (Growth Engine)" : "Growth Engine"}
              </h2>
            </div>
            <StatusBadge tone="emerald" pulse>
              {isAr ? "نشط • تجديد تلقائي" : "Active • Auto-Renew"}
            </StatusBadge>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600">
                {isAr ? "المحادثات المستخدمة هذا الشهر" : "Monthly Conversations Used"}
              </span>
              <span className="font-mono font-bold text-slate-950">28,400 / 35,000</span>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-[81%] rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
            </div>
            <div className="mt-2 flex justify-between text-[11px] text-slate-500">
              <span>{isAr ? "81% مستخدم" : "81% used"}</span>
              <span>{isAr ? "المتبقي 6,600 محادثة" : "6,600 remaining"}</span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5">
              <div className="text-[11px] text-slate-500">
                {isAr ? "الموظفون" : "Team Seats"}
              </div>
              <div className="mt-1 font-mono text-base font-extrabold text-slate-950">
                9 / 15
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5">
              <div className="text-[11px] text-slate-500">
                {isAr ? "أرقام WABA" : "WABA Numbers"}
              </div>
              <div className="mt-1 font-mono text-base font-extrabold text-slate-950">
                1 / 2
              </div>
            </div>
            <div className="col-span-2 rounded-2xl border border-slate-100 bg-slate-50 p-3.5 sm:col-span-1">
              <div className="text-[11px] text-slate-500">
                {isAr ? "تاريخ التجديد" : "Next Billing"}
              </div>
              <div className="mt-1 font-mono text-base font-extrabold text-slate-950">
                2027-01-01
              </div>
            </div>
          </div>
        </div>

        {/* Meta Conversation Wallet with Custom "Other" Amount */}
        <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-950 via-slate-950 to-teal-950 p-4 text-white shadow-xl sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <Wallet className="h-4 w-4" />
                {isAr ? "محفظة رسائل Meta الرسمية" : "Meta Conversation Wallet"}
              </span>
              <CreditCard className="h-5 w-5 text-slate-400" />
            </div>

            <div className="mt-4 font-mono text-3xl font-extrabold text-white sm:text-4xl">
              {walletBalance.toLocaleString("en-US")} {sarUnit}
            </div>
            <p className="mt-1.5 text-xs text-slate-300">
              {isAr
                ? "كل عملية شحن تُسجّل آلياً باسم المستخدم ومعرفه في سجل التدقيق والأمان."
                : "Every recharge automatically logs operator name and User ID for security auditing."}
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <CustomSelect
              dark
              size="sm"
              label={isAr ? "مبلغ الشحن الفوري" : "Top-Up Amount"}
              value={topUpChoice}
              onChange={setTopUpChoice}
              options={[
                { value: "200", label: `200 ${sarUnit}` },
                {
                  value: "400",
                  label: `400 ${sarUnit}`,
                  badge: isAr ? "الأكثر طلباً" : "Popular",
                },
                {
                  value: "1000",
                  label: `1,000 ${sarUnit}`,
                  badge: isAr ? "+50 ر.س هدية" : "+50 SAR",
                },
                { value: "2000", label: `2,000 ${sarUnit}` },
                {
                  value: "custom",
                  label: isAr ? "قيمة أخرى (مبلغ مخصص)" : "Other (Custom Amount)",
                  badge: isAr ? "مخصص" : "Custom",
                },
              ]}
            />

            {topUpChoice === "custom" && (
              <PrecisionInput
                dark
                type="number"
                mono
                min={50}
                label={isAr ? "أدخل المبلغ المطلوب بالريال" : "Enter Custom Amount (SAR)"}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                trailingBadge={sarUnit}
              />
            )}

            <button
              type="button"
              onClick={handleTopUp}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-xs font-bold text-slate-950 hover:bg-emerald-400 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isAr ? "شحن الرصيد وتسجيل التدقيق" : "Top Up & Log Audit"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Security & Recharge Audit Log Table */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-4 sm:px-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>
              {isAr
                ? "سجل التدقيق والأمان لعمليات الشحن (من قام بالشحن)"
                : "Wallet Recharge Security & Audit Log"}
            </span>
          </h2>
          <Link
            href={`/${locale}/audit`}
            className="font-mono text-[11px] font-bold text-emerald-700 hover:underline"
          >
            {isAr ? "فتح سجل التدقيق الكامل ←" : "Open Full Audit Log →"}
          </Link>
        </div>
        {auditPaging.isLoading ? (
          <TableRowsSkeleton rows={auditPaging.pageSize} cols={5} />
        ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/80 text-slate-500">
              <tr>
                <th className="px-5 py-3.5 text-start font-bold">Ref ID</th>
                <th className="px-5 py-3.5 text-start font-bold">
                  {isAr ? "المستخدم (الاسم والمعرف)" : "Recharged By (User)"}
                </th>
                <th className="px-5 py-3.5 text-start font-bold">
                  {isAr ? "المبلغ" : "Amount"}
                </th>
                <th className="px-5 py-3.5 text-start font-bold">
                  {isAr ? "الوسيلة" : "Method"}
                </th>
                <th className="px-5 py-3.5 text-start font-bold">
                  {isAr ? "التوقيت" : "Time"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditPaging.pageItems.map((log) => (
                <tr key={log.refId} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-mono font-bold text-slate-900">
                    {log.refId}
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-bold text-slate-950">{log.userName}</div>
                    <div className="font-mono text-[11px] text-emerald-700">
                      {log.userId} • {log.role}
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono font-extrabold text-emerald-700">
                    +{log.amountSar.toLocaleString("en-US")} {sarUnit}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{log.method}</td>
                  <td className="px-5 py-4 font-mono text-slate-500">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        )}
        <PaginationBar
          locale={locale}
          page={auditPaging.page}
          pageSize={auditPaging.pageSize}
          totalItems={auditPaging.totalItems}
          totalPages={auditPaging.totalPages}
          onPageChange={auditPaging.setPage}
          onPageSizeChange={auditPaging.setPageSize}
        />
      </div>

      {/* Invoices Table */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        <div className="border-b border-slate-100 px-4 py-4 sm:px-6">
          <h2 className="text-base font-extrabold text-slate-950">
            {isAr ? "سجل الفواتير الضريبية" : "Tax Invoices History"}
          </h2>
        </div>
        {invoicesPaging.isLoading ? (
          <TableRowsSkeleton rows={invoicesPaging.pageSize} cols={5} />
        ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/80 text-slate-500">
              <tr>
                <th className="px-5 py-3.5 text-start font-bold">ID</th>
                <th className="px-5 py-3.5 text-start font-bold">
                  {isAr ? "التاريخ" : "Date"}
                </th>
                <th className="px-5 py-3.5 text-start font-bold">
                  {isAr ? "البند" : "Description"}
                </th>
                <th className="px-5 py-3.5 text-start font-bold">
                  {isAr ? "المبلغ" : "Amount"}
                </th>
                <th className="px-5 py-3.5 text-start font-bold">PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoicesPaging.pageItems.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-mono font-bold text-slate-900">
                    {inv.id}
                  </td>
                  <td className="px-5 py-4 font-mono text-slate-500">{inv.date}</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{inv.item}</td>
                  <td className="px-5 py-4 font-mono font-extrabold text-emerald-700">
                    {inv.amount}
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                      <Download className="h-3 w-3" />
                      PDF
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        )}
        <PaginationBar
          locale={locale}
          page={invoicesPaging.page}
          pageSize={invoicesPaging.pageSize}
          totalItems={invoicesPaging.totalItems}
          totalPages={invoicesPaging.totalPages}
          onPageChange={invoicesPaging.setPage}
          onPageSizeChange={invoicesPaging.setPageSize}
        />
      </div>
    </div>
  );
}
