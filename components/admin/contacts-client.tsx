"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, MessageSquare, Plus, Search, Users, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  PhoneCodeInput,
  PrecisionInput,
  StatusBadge,
} from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";

interface ContactRow {
  id: string;
  name: string;
  phone: string;
  segment: "vip" | "cart" | "wholesale" | "regular";
  ordersCount: number;
  ltv: string;
  optIn: boolean;
  lastActive: string;
}

export function ContactsClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [search, setSearch] = useState("");
  const [segmentFilter, setSegmentFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);

  const [newName, setNewName] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [newPhone, setNewPhone] = useState("");
  const [newSegment, setNewSegment] = useState<"vip" | "cart" | "wholesale" | "regular">("vip");

  const [contacts, setContacts] = useState<ContactRow[]>([
    {
      id: "ct-1",
      name: isAr ? "خالد العتيبي" : "Khaled Al-Otaibi",
      phone: "+966 55 391 8820",
      segment: "vip",
      ordersCount: 14,
      ltv: isAr ? "12,825 ر.س" : "12,825 SAR",
      optIn: true,
      lastActive: "14:22",
    },
    {
      id: "ct-2",
      name: isAr ? "نورة الدوسري" : "Noura Al-Dosari",
      phone: "+966 50 412 7701",
      segment: "regular",
      ordersCount: 4,
      ltv: isAr ? "1,800 ر.س" : "1,800 SAR",
      optIn: true,
      lastActive: "13:45",
    },
    {
      id: "ct-3",
      name: isAr ? "شركة أفق للتجارة" : "Ofoq Trading Co.",
      phone: "+971 52 904 1182",
      segment: "wholesale",
      ordersCount: 22,
      ltv: isAr ? "70,875 ر.س" : "70,875 SAR",
      optIn: true,
      lastActive: "12:10",
    },
    {
      id: "ct-4",
      name: isAr ? "فيصل السبيعي" : "Faisal Al-Subaie",
      phone: "+966 54 882 1039",
      segment: "cart",
      ordersCount: 1,
      ltv: isAr ? "540 ر.س" : "540 SAR",
      optIn: true,
      lastActive: "Yesterday",
    },
    {
      id: "ct-5",
      name: isAr ? "ريم الحربي" : "Reem Al-Harbi",
      phone: "+965 99 104 3312",
      segment: "regular",
      ordersCount: 2,
      ltv: isAr ? "790 ر.س" : "790 SAR",
      optIn: false,
      lastActive: "3d ago",
    },
  ]);

  const segmentLabels: Record<ContactRow["segment"], string> = {
    vip: isAr ? "عملاء VIP" : "VIP Buyers",
    cart: isAr ? "سلات متروكة" : "Abandoned Cart",
    wholesale: isAr ? "مبيعات جملة" : "Wholesale B2B",
    regular: isAr ? "عميل متجر" : "Store Customer",
  };

  const filtered = contacts.filter((c) => {
    const q = search.toLowerCase();
    const matches =
      c.name.toLowerCase().includes(q) || c.phone.includes(q);
    if (!matches) return false;
    if (segmentFilter !== "all" && c.segment !== segmentFilter) return false;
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

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    const created: ContactRow = {
      id: `ct-${Date.now()}`,
      name: newName || (isAr ? "عميل جديد" : "New Contact"),
      phone: `${countryCode} ${newPhone || "55 110 2233"}`,
      segment: newSegment,
      ordersCount: 0,
      ltv: isAr ? "0 ر.س" : "0 SAR",
      optIn: true,
      lastActive: "Now",
    };
    setContacts([created, ...contacts]);
    setNewName("");
    setNewPhone("");
    setModalOpen(false);
  };

  const exportCsv = () => {
    const header = "Name,Phone,Segment,Orders,LTV,OptIn\n";
    const body = filtered
      .map(
        (c) =>
          `"${c.name}","${c.phone}","${c.segment}",${c.ordersCount},"${c.ltv}",${c.optIn}`
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "store-message-contacts.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950">
            {isAr ? "جهات الاتصال والجمهور (CRM)" : "Contacts & Audience CRM"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "إدارة قاعدة عملاء واتساب، التصنيفات، حالة الموافقة Opt-in، وقيمة الطلبات."
              : "Manage WhatsApp opt-in audiences, VIP labels, order LTV, and CSV exports."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 cursor-pointer"
          >
            <Download className="h-4 w-4 text-emerald-600" />
            <span>{isAr ? "تصدير CSV" : "Export CSV"}</span>
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-600/20 hover:brightness-110 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>{isAr ? "إضافة جهة اتصال" : "Add Contact"}</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:grid-cols-12">
        <div className="relative min-w-0 sm:col-span-8">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isAr ? "ابحث باسم العميل أو رقم الجوال..." : "Search contact name or WhatsApp phone..."
            }
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 ps-10 pe-4 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="min-w-0 sm:col-span-4">
          <CustomSelect
            size="sm"
            value={segmentFilter}
            onChange={setSegmentFilter}
            options={[
              { value: "all", label: isAr ? "جميع الشرائح" : "All Segments" },
              { value: "vip", label: segmentLabels.vip },
              { value: "cart", label: segmentLabels.cart },
              { value: "wholesale", label: segmentLabels.wholesale },
              { value: "regular", label: segmentLabels.regular },
            ]}
          />
        </div>
      </div>

      {/* Contacts Table */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {isLoading ? (
          <TableRowsSkeleton rows={pageSize} cols={6} />
        ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/80 text-slate-500">
              <tr>
                <th className="px-5 py-4 text-start font-bold">
                  {isAr ? "العميل" : "Contact"}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {isAr ? "رقم الواتساب" : "WhatsApp Number"}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {isAr ? "الشريحة" : "Segment"}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {isAr ? "الطلبات / القيمة" : "Orders / LTV"}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {isAr ? "حالة Opt-in" : "Opt-in"}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {isAr ? "تواصل" : "Action"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pageItems.map((c) => (
                <tr key={c.id} className="hover:bg-emerald-50/35">
                  <td className="px-5 py-4">
                    <div className="font-bold text-slate-950">{c.name}</div>
                    <div className="text-[11px] text-slate-400">{c.lastActive}</div>
                  </td>
                  <td dir="ltr" className="px-5 py-4 font-mono font-medium text-slate-700">
                    {c.phone}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                      {segmentLabels[c.segment]}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-mono font-bold text-slate-800">
                    {c.ordersCount} • <span className="text-emerald-700">{c.ltv}</span>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge tone={c.optIn ? "emerald" : "slate"}>
                      {c.optIn
                        ? isAr
                          ? "موافق"
                          : "Opted-in"
                        : isAr
                          ? "ملغى"
                          : "Unsubscribed"}
                    </StatusBadge>
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/${locale}/inbox`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-slate-800"
                    >
                      <MessageSquare className="h-3 w-3 text-emerald-400" />
                      <span>{isAr ? "مراسلة" : "Chat"}</span>
                    </Link>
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

      {/* Add Contact Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Users className="h-4 w-4" />
                </div>
                <h2 className="text-base font-extrabold text-slate-950">
                  {isAr ? "إضافة عميل إلى الجمهور" : "Add Contact to Audience"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddContact} className="mt-5 space-y-4">
              <PrecisionInput
                label={isAr ? "اسم العميل" : "Customer Name"}
                placeholder={isAr ? "مثال: محمد العلي" : "e.g. Mohammed Ali"}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <PhoneCodeInput
                label={isAr ? "رقم الواتساب" : "WhatsApp Number"}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={newPhone}
                onChange={setNewPhone}
              />
              <CustomSelect
                label={isAr ? "الشريحة المستهدفة" : "Audience Segment"}
                value={newSegment}
                onChange={(v) => setNewSegment(v as ContactRow["segment"])}
                options={[
                  { value: "vip", label: segmentLabels.vip },
                  { value: "cart", label: segmentLabels.cart },
                  { value: "wholesale", label: segmentLabels.wholesale },
                  { value: "regular", label: segmentLabels.regular },
                ]}
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {isAr ? "حفظ العميل" : "Save Contact"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
