"use client";

import { useState } from "react";
import { CheckCircle2, CreditCard, Download, Sparkles, Wallet } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import { StatusBadge } from "@/components/ui/custom-fields";

export function BillingClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [walletBalance, setWalletBalance] = useState(1575);
  const [topUpAmount, setTopUpAmount] = useState("400");
  const [topUpToast, setTopUpToast] = useState(false);
  const sarUnit = isAr ? "ر.س" : "SAR";

  const invoices = [
    {
      id: "INV-2026-12",
      date: "2026-12-01",
      item: isAr ? "باقة نمو الأعمال + رصيد محادثات" : "Growth Engine + Meta Wallet",
      amount: isAr ? "489 ر.س" : "489 SAR",
      status: "paid",
    },
    {
      id: "INV-2026-11",
      date: "2026-11-01",
      item: isAr ? "باقة نمو الأعمال الشهرية" : "Growth Engine Monthly Plan",
      amount: isAr ? "489 ر.س" : "489 SAR",
      status: "paid",
    },
    {
      id: "INV-2026-10",
      date: "2026-10-01",
      item: isAr ? "شحن رصيد رسائل تسويقية" : "Marketing Conversation Top-Up",
      amount: isAr ? "400 ر.س" : "400 SAR",
      status: "paid",
    },
  ];

  const handleTopUp = () => {
    setWalletBalance((b) => b + Number(topUpAmount));
    setTopUpToast(true);
    setTimeout(() => setTopUpToast(false), 2600);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-950">
          {isAr ? "الاشتراك، رصيد Meta، والفواتير" : "Plan, Meta Wallet & Billing"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {isAr
            ? "تابع استهلاك المحادثات الشهرية، اشحن رصيد رسائل Meta، وحمّل فواتيرك الضريبية."
            : "Track monthly conversation quotas, top up your Meta message wallet, and download invoices."}
        </p>
      </div>

      {topUpToast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>
            {isAr
              ? `تم شحن رصيد محفظة Meta بمبلغ ${topUpAmount} ر.س بنجاح`
              : `Meta Wallet topped up by ${topUpAmount} SAR successfully`}
          </span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Current Plan & Quota */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-7">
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
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5 col-span-2 sm:col-span-1">
              <div className="text-[11px] text-slate-500">
                {isAr ? "تاريخ التجديد" : "Next Billing"}
              </div>
              <div className="mt-1 font-mono text-base font-extrabold text-slate-950">
                2027-01-01
              </div>
            </div>
          </div>
        </div>

        {/* Meta Conversation Wallet */}
        <div className="flex flex-col justify-between rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-950 via-slate-950 to-teal-950 p-6 text-white shadow-xl lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <Wallet className="h-4 w-4" />
                {isAr ? "محفظة رسائل Meta الرسمية" : "Meta Conversation Wallet"}
              </span>
              <CreditCard className="h-5 w-5 text-slate-400" />
            </div>

            <div className="mt-4 font-mono text-4xl font-extrabold text-white">
              {walletBalance.toLocaleString("en-US")} {sarUnit}
            </div>
            <p className="mt-1.5 text-xs text-slate-300">
              {isAr
                ? "يُخصم منه تلقائياً تكلفة المحادثات التسويقية والخدمية حسب تسعيرة Meta."
                : "Used automatically for Meta per-conversation marketing & utility fees."}
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <CustomSelect
              dark
              size="sm"
              label={isAr ? "مبلغ الشحن الفوري" : "Quick Top-Up Amount"}
              value={topUpAmount}
              onChange={setTopUpAmount}
              options={[
                { value: "200", label: `200 ${sarUnit}` },
                { value: "400", label: `400 ${sarUnit}`, badge: isAr ? "الأكثر طلباً" : "Popular" },
                { value: "1000", label: `1,000 ${sarUnit}`, badge: isAr ? "+50 ر.س هدية" : "+50 SAR Bonus" },
                { value: "2000", label: `2,000 ${sarUnit}` },
              ]}
            />
            <button
              type="button"
              onClick={handleTopUp}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-xs font-bold text-slate-950 hover:bg-emerald-400 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isAr ? "شحن الرصيد الآن" : "Top Up Wallet Now"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-extrabold text-slate-950">
            {isAr ? "سجل الفواتير الضريبية" : "Tax Invoices History"}
          </h2>
        </div>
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
              {invoices.map((inv) => (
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
      </div>
    </div>
  );
}
