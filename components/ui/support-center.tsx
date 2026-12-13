"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ImagePlus,
  LifeBuoy,
  Lock,
  Plus,
  Search,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import {
  CustomSelect,
  type SelectOption,
  SmartRelationalSelect,
} from "@/components/ui/custom-select";
import {
  PrecisionInput,
  PrecisionTextarea,
  StatusBadge,
} from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";
import {
  nextTicketId,
  type SupportTicket,
  type TicketAttachment,
  useSupportTickets,
} from "@/lib/support-store";

interface SupportCenterProps {
  locale: Locale;
  mode: "admin" | "super-admin";
}

export function SupportCenter({ locale, mode }: SupportCenterProps) {
  const isAr = locale === "ar";
  const isSuper = mode === "super-admin";
  const [tickets, setTickets] = useSupportTickets();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [newModalOpen, setNewModalOpen] = useState(false);

  // New Ticket Form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<SupportTicket["category"]>("api");
  const [priority, setPriority] = useState<SupportTicket["priority"]>("high");
  const [errorCode, setErrorCode] = useState("");
  const [attachments, setAttachments] = useState<TicketAttachment[]>([]);
  const [toastMsg, setToastMsg] = useState("");

  const [errorOptions, setErrorOptions] = useState<SelectOption[]>([
    {
      value: "ERR-WH-502",
      label: "ERR-WH-502 • Webhook Endpoint Timeout (502)",
      badge: "Webhook",
      description: isAr ? "فشل استجابة خادم المتجر" : "Storefront callback timeout",
    },
    {
      value: "ERR-META-131047",
      label: "ERR-META-131047 • Re-engagement 24h Window Expired",
      badge: "Meta API",
      description: isAr ? "تجاوز نافذة 24 ساعة" : "24h window closed — use template",
    },
    {
      value: "ERR-TPL-400",
      label: "ERR-TPL-400 • Template Variable Mismatch",
      badge: "Templates",
      description: isAr ? "عدم تطابق متغيرات القالب" : "Variable count mismatch",
    },
    {
      value: "ERR-BILL-402",
      label: "ERR-BILL-402 • Insufficient Meta Wallet Balance",
      badge: "Billing",
      description: isAr ? "رصيد المحفظة غير كافٍ" : "Low wallet balance",
    },
  ]);

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const code = sp.get("errorCode");
      const errTitle = sp.get("title");
      if (code || errTitle) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (code) setErrorCode(code);
        if (errTitle) setTitle(errTitle);
        setNewModalOpen(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const visibleTickets = tickets.filter((t) => {
    if (!isSuper && t.tenantId !== "t-101") return false;
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        t.id.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.tenantName.toLowerCase().includes(q) ||
        (t.errorCode?.toLowerCase().includes(q) ?? false)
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
  } = usePaginatedList(visibleTickets, 5);

  const handleImageUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        if (!result) return;
        setAttachments((prev) => [
          ...prev,
          { id: `att-${Date.now()}-${Math.random()}`, name: file.name, dataUrl: result },
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newId = nextTicketId(tickets, 2026);
    const created: SupportTicket = {
      id: newId,
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      status: "open",
      errorCode: errorCode || undefined,
      tenantId: "t-101",
      tenantName: "متجر نخبة العود (Nukhba Oud)",
      createdBy: isSuper ? "طارق المنصور" : "سارة المنصور",
      createdByUserId: isSuper ? "USR-SA-001" : "USR-ADM-101",
      createdAt: "2026-12-13 Now",
      attachments,
      messages: [
        {
          id: `m-${Date.now()}`,
          senderName: isSuper ? "طارق المنصور" : "سارة المنصور",
          senderRole: mode,
          body: description.trim(),
          images: attachments.map((a) => a.dataUrl),
          time: "Now",
        },
      ],
    };

    setTickets([created, ...tickets]);
    setTitle("");
    setDescription("");
    setErrorCode("");
    setAttachments([]);
    setNewModalOpen(false);
    setToastMsg(
      isAr
        ? `تم إنشاء تذكرة الدعم رقم #${newId} — اضغط على التذكرة لفتح صفحتها`
        : `Support ticket #${newId} created — click to open its page`
    );
    setTimeout(() => setToastMsg(""), 4000);
  };

  const statusBadge = (s: SupportTicket["status"]) => {
    if (s === "resolved")
      return (
        <StatusBadge tone="slate">
          <Lock className="h-3 w-3" />
          {isAr ? "مغلقة / تم الحل" : "Closed & Resolved"}
        </StatusBadge>
      );
    if (s === "in_progress")
      return (
        <StatusBadge tone="amber" pulse>
          {isAr ? "قيد المعالجة" : "In Progress"}
        </StatusBadge>
      );
    return (
      <StatusBadge tone="emerald" pulse>
        {isAr ? "مفتوحة" : "Open"}
      </StatusBadge>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
            <LifeBuoy className="h-3.5 w-3.5" />
            <span>
              {isSuper
                ? isAr
                  ? "مركز الرد وإغلاق التذاكر"
                  : "Platform Support Desk"
                : isAr
                  ? "تذاكر الدعم الفني"
                  : "Merchant Support Desk"}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-950">
            {isSuper
              ? isAr
                ? "إدارة تذاكر الدعم الفني"
                : "Support Tickets Console"
              : isAr
                ? "الدعم الفني ورفع التذاكر"
                : "Support Tickets & Help Desk"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isSuper
              ? isAr
                ? "اضغط على أي تذكرة لفتح صفحتها المستقلة والرد عليها أو إغلاقها بعد الحل."
                : "Click any ticket to open its dedicated page, reply to the tenant, or close it."
              : isAr
                ? "كل تذكرة لها صفحة مستقلة؛ اضغط على التذكرة لعرض التفاصيل والردود (يتم إغلاق التذكرة عبر السوبر أدمن فقط)."
                : "Each ticket opens in its own page. Only Super Admin support can close/resolve a ticket."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setNewModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-slate-800 cursor-pointer"
        >
          <Plus className="h-4 w-4 text-emerald-400" />
          <span>{isAr ? "تذكرة دعم جديدة" : "New Support Ticket"}</span>
        </button>
      </div>

      {toastMsg && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:grid-cols-12">
        <div className="relative min-w-0 sm:col-span-8">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isAr ? "ابحث برقم التذكرة 01-2026 أو العنوان أو رمز الخطأ..." : "Search ID 01-2026, title, or error code..."
            }
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 ps-10 pe-4 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="min-w-0 sm:col-span-4">
          <CustomSelect
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: "all", label: isAr ? "جميع الحالات" : "All Statuses" },
              { value: "open", label: isAr ? "مفتوحة" : "Open" },
              { value: "in_progress", label: isAr ? "قيد المعالجة" : "In Progress" },
              { value: "resolved", label: isAr ? "مغلقة / تم الحل" : "Closed & Resolved" },
            ]}
          />
        </div>
      </div>

      {/* Closed Tickets List Table (Click to Open Dedicated Ticket Page) */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {isLoading ? (
          <TableRowsSkeleton rows={pageSize} cols={5} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/90 text-slate-500">
                <tr>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "رقم التذكرة" : "Ticket ID"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "العنوان والمتجر" : "Subject & Tenant"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "الخطأ المرتبط" : "Error Code"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "الحالة" : "Status"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "التفاصيل" : "Action"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-slate-400">
                      {isAr ? "لا توجد تذاكر مطابقة." : "No matching tickets found."}
                    </td>
                  </tr>
                ) : (
                  pageItems.map((t) => (
                    <tr key={t.id} className="transition-colors hover:bg-emerald-50/35">
                      <td className="px-5 py-4">
                        <span
                          dir="ltr"
                          className="rounded-lg bg-slate-950 px-2.5 py-1 font-mono text-[11px] font-extrabold text-emerald-400"
                        >
                          #{t.id}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <Link
                          href={`/${locale}/support/${t.id}`}
                          className="font-extrabold text-slate-950 hover:text-emerald-700 hover:underline"
                        >
                          {t.title}
                        </Link>
                        <div className="mt-0.5 text-[11px] text-slate-500">
                          {t.tenantName} • {t.messages.length}{" "}
                          {isAr ? "رسائل" : "messages"} • {t.createdAt}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        {t.errorCode ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-900">
                            <AlertTriangle className="h-3 w-3" />
                            {t.errorCode}
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4">{statusBadge(t.status)}</td>
                      <td className="px-5 py-4">
                        <Link
                          href={`/${locale}/support/${t.id}`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-[11px] font-bold text-white transition hover:bg-slate-800 whitespace-nowrap"
                        >
                          <span>{isAr ? "فتح التذكرة" : "Open Ticket"}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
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

      {/* Create New Ticket Modal */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-950">
                  {isAr ? "فتح تذكرة دعم فني جديدة" : "Open New Support Ticket"}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] font-bold text-emerald-700">
                  {isAr ? "الرقم الفريد التلقائي:" : "Next Unique ID:"} #
                  {nextTicketId(tickets, 2026)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNewModalOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="mt-5 space-y-4">
              <PrecisionInput
                required
                label={isAr ? "عنوان تذكرة الدعم" : "Ticket Title"}
                placeholder={
                  isAr
                    ? "مثال: توقف Webhook عند تأكيد طلبات سلة"
                    : "e.g. Webhook delivery timeout on order confirmation"
                }
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <CustomSelect
                  label={isAr ? "التصنيف" : "Category"}
                  value={category}
                  onChange={(v) => setCategory(v as SupportTicket["category"])}
                  options={[
                    { value: "api", label: "API & Webhooks" },
                    { value: "meta", label: "Meta Cloud / Templates" },
                    { value: "billing", label: isAr ? "الفواتير والشحن" : "Billing & Wallet" },
                    { value: "bug", label: isAr ? "خطأ تقني" : "Technical Issue" },
                  ]}
                />
                <CustomSelect
                  label={isAr ? "الأهمية" : "Priority"}
                  value={priority}
                  onChange={(v) => setPriority(v as SupportTicket["priority"])}
                  options={[
                    { value: "low", label: isAr ? "منخفضة" : "Low" },
                    { value: "medium", label: isAr ? "متوسطة" : "Medium" },
                    { value: "high", label: isAr ? "عالية" : "High" },
                    { value: "critical", label: isAr ? "طارئة" : "Critical" },
                  ]}
                />
              </div>

              <SmartRelationalSelect
                label={isAr ? "ربط برمز الخطأ المسجل (اختياري)" : "Linked Error Record (Optional)"}
                value={errorCode}
                onChange={setErrorCode}
                options={errorOptions}
                placeholder={isAr ? "ابحث واختر رمز الخطأ..." : "Search or select error code..."}
                searchPlaceholder={isAr ? "ابحث بالكود أو الوصف..." : "Search error code..."}
                quickAddTitle={isAr ? "إضافة رمز خطأ سريع" : "Quick Add Error"}
                quickAddLabelPlaceholder={isAr ? "مثال: ERR-CUSTOM-500" : "e.g. ERR-CUSTOM-500"}
                quickAddMetaPlaceholder={isAr ? "الوحدة (Webhook / API)" : "Module"}
                quickAddButtonLabel={isAr ? "إضافة واختيار" : "Add & Select"}
                onQuickAdd={({ label: l, meta }) => {
                  const codeVal = l.split(" ")[0].toUpperCase();
                  const opt: SelectOption = {
                    value: codeVal,
                    label: l,
                    badge: meta || "Custom",
                  };
                  setErrorOptions((prev) => [opt, ...prev]);
                  return opt;
                }}
              />

              <PrecisionTextarea
                required
                rows={4}
                label={isAr ? "تفاصيل المشكلة" : "Issue Details"}
                placeholder={
                  isAr
                    ? "اشرح تفاصيل المشكلة والخطوات التي أدت لظهورها..."
                    : "Describe what happened and how to reproduce..."
                }
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  {isAr ? "رفع صور أو لقطات شاشة مرفقة" : "Upload Supporting Screenshots"}
                </label>
                <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-5 text-center transition hover:border-emerald-400 cursor-pointer">
                  <ImagePlus className="h-6 w-6 text-emerald-600" />
                  <span className="mt-1.5 text-xs font-bold text-slate-700">
                    {isAr
                      ? "اضغط لاختيار صورة أو عدة صور من جهازك"
                      : "Click to upload one or more images"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleImageUpload(e.target.files)}
                    className="hidden"
                  />
                </label>

                {attachments.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {attachments.map((att) => (
                      <div
                        key={att.id}
                        className="relative h-16 w-24 overflow-hidden rounded-xl border border-slate-200"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={att.dataUrl}
                          alt={att.name}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setAttachments((prev) => prev.filter((a) => a.id !== att.id))
                          }
                          className="absolute top-1 end-1 rounded-full bg-slate-950/80 p-0.5 text-white cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {isAr ? "إرسال التذكرة" : "Submit Ticket"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
