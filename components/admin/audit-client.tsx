"use client";

import { useState } from "react";
import { ScrollText, Search, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import { StatusBadge } from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";
import {
  type SecurityAuditCategory,
  useSecurityAuditLogs,
} from "@/lib/audit-store";

export function AdminAuditClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const logs = useSecurityAuditLogs();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"all" | SecurityAuditCategory>("all");

  const filtered = logs.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        item.id.toLowerCase().includes(q) ||
        item.actorName.toLowerCase().includes(q) ||
        item.actorUserId.toLowerCase().includes(q) ||
        item.actionAr.toLowerCase().includes(q) ||
        item.actionEn.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const {
    page,
    pageSize,
    totalItems,
    totalPages,
    pageItems,
    isLoading,
    setPage,
    setPageSize,
  } = usePaginatedList(filtered, 5);

  const categoryBadge = (cat: SecurityAuditCategory) => {
    switch (cat) {
      case "wallet_recharge":
        return (
          <StatusBadge tone="emerald">
            {isAr ? "شحن رصيد" : "Wallet Recharge"}
          </StatusBadge>
        );
      case "user_change":
        return (
          <StatusBadge tone="sky">
            {isAr ? "تغيير مستخدم" : "User Change"}
          </StatusBadge>
        );
      case "password_change":
        return (
          <StatusBadge tone="amber">
            {isAr ? "تغيير كلمة مرور" : "Password Change"}
          </StatusBadge>
        );
      case "plan_change":
        return (
          <StatusBadge tone="emerald">
            {isAr ? "تغيير / تجديد باقة" : "Plan Change"}
          </StatusBadge>
        );
      default:
        return (
          <StatusBadge tone="slate">
            {isAr ? "تعديل الأدمن" : "Admin Edit"}
          </StatusBadge>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {isAr ? "سجل مستقل عن الإشعارات الأساسية" : "Dedicated Security Audit Plane"}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-950">
            {isAr ? "سجل التدقيق والأمان (Security Audit)" : "Security & Audit Log"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "توثيق شامل لتغييرات المستخدمين، كلمات المرور، الباقات، شحن المحفظة، وتعديلات الأدمن."
              : "Complete immutable tracking of user changes, passwords, plan requests, wallet recharges, and admin edits."}
          </p>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:grid-cols-12">
        <div className="relative min-w-0 sm:col-span-7">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isAr
                ? "ابحث باسم المستخدم، USR، أو نوع الحدث..."
                : "Search by actor, USR ID, or event..."
            }
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 ps-10 pe-4 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="min-w-0 sm:col-span-5">
          <CustomSelect
            value={category}
            onChange={(v) => setCategory(v as "all" | SecurityAuditCategory)}
            options={[
              { value: "all", label: isAr ? "كل أحداث التدقيق" : "All Audit Events" },
              { value: "wallet_recharge", label: isAr ? "عمليات شحن الرصيد" : "Wallet Recharges" },
              { value: "user_change", label: isAr ? "تغيير المستخدمين" : "User Changes" },
              { value: "password_change", label: isAr ? "تغيير كلمات المرور" : "Password Changes" },
              { value: "plan_change", label: isAr ? "تغيير وتجديد الباقات" : "Plan Changes" },
              { value: "admin_edit", label: isAr ? "تعديلات لوحة الأدمن" : "Admin Settings Edits" },
            ]}
          />
        </div>
      </div>

      {/* Paginated Security Audit Table */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {isLoading ? (
          <TableRowsSkeleton rows={pageSize} cols={5} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/90 text-slate-500">
                <tr>
                  <th className="px-5 py-4 text-start font-bold">Audit ID</th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "التصنيف" : "Category"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "المستخدم المنفّذ" : "Actor (User)"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "تفاصيل العملية" : "Action Details"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "الهدف والتوقيت" : "Target & Time"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 font-mono font-bold text-slate-900">
                        <ScrollText className="h-3.5 w-3.5 text-emerald-600" />
                        {item.id}
                      </span>
                    </td>
                    <td className="px-5 py-4">{categoryBadge(item.category)}</td>
                    <td className="px-5 py-4">
                      <div className="font-bold text-slate-950">{item.actorName}</div>
                      <div className="font-mono text-[11px] text-emerald-700">
                        {item.actorUserId} • {item.actorRole}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-800">
                      {isAr ? item.actionAr : item.actionEn}
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-mono text-[11px] font-bold text-slate-700">
                        {item.target}
                      </div>
                      <div className="font-mono text-[10px] text-slate-400">
                        {item.time} • IP {item.ip}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <PaginationBar
          locale={locale}
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          totalPages={totalPages}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      </div>
    </div>
  );
}
