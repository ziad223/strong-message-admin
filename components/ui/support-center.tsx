"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ImagePlus,
  LifeBuoy,
  MessageSquare,
  Plus,
  Search,
  Send,
  ShieldCheck,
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

  const [selectedId, setSelectedId] = useState<string>("01-2026");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  // New Ticket Form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<SupportTicket["category"]>("api");
  const [priority, setPriority] = useState<SupportTicket["priority"]>("high");
  const [errorCode, setErrorCode] = useState("");
  const [attachments, setAttachments] = useState<TicketAttachment[]>([]);

  // Reply composer
  const [replyText, setReplyText] = useState("");
  const [replyImages, setReplyImages] = useState<string[]>([]);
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

  // Read error prefill from Error Log deep link (?errorCode=...&title=...)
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
      // ignore URL parse error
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

  const activeTicket =
    visibleTickets.find((t) => t.id === selectedId) ?? visibleTickets[0] ?? null;

  const handleImageUpload = (
    files: FileList | null,
    target: "ticket" | "reply"
  ) => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        if (!result) return;
        if (target === "ticket") {
          setAttachments((prev) => [
            ...prev,
            { id: `att-${Date.now()}-${Math.random()}`, name: file.name, dataUrl: result },
          ]);
        } else {
          setReplyImages((prev) => [...prev, result]);
        }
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
      createdAt: "2026-12-13 15:45",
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

    const nextList = [created, ...tickets];
    setTickets(nextList);
    setSelectedId(newId);
    setTitle("");
    setDescription("");
    setErrorCode("");
    setAttachments([]);
    setNewModalOpen(false);
    setToastMsg(
      isAr
        ? `تم إنشاء تذكرة الدعم رقم ${newId} وإرسالها بنجاح`
        : `Support ticket ${newId} created successfully`
    );
    setTimeout(() => setToastMsg(""), 3500);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicket || (!replyText.trim() && replyImages.length === 0)) return;

    const newReply = {
      id: `m-${Date.now()}`,
      senderName: isSuper ? "طارق المنصور — دعم المنصة" : "سارة المنصور",
      senderRole: mode,
      body: replyText.trim() || (isAr ? "مرفق صورة توضيحية" : "Attached screenshot"),
      images: replyImages.length > 0 ? replyImages : undefined,
      time: "Now",
    };

    const nextList = tickets.map((t) =>
      t.id === activeTicket.id
        ? {
            ...t,
            status:
              isSuper && t.status === "open" ? ("in_progress" as const) : t.status,
            messages: [...t.messages, newReply],
          }
        : t
    );

    setTickets(nextList);
    setReplyText("");
    setReplyImages([]);
  };

  const updateTicketStatus = (status: SupportTicket["status"]) => {
    if (!activeTicket) return;
    setTickets(
      tickets.map((t) => (t.id === activeTicket.id ? { ...t, status } : t))
    );
  };

  const statusBadge = (s: SupportTicket["status"]) => {
    if (s === "resolved")
      return <StatusBadge tone="emerald">{isAr ? "تم الحل" : "Resolved"}</StatusBadge>;
    if (s === "in_progress")
      return (
        <StatusBadge tone="amber" pulse>
          {isAr ? "قيد المعالجة" : "In Progress"}
        </StatusBadge>
      );
    return (
      <StatusBadge tone="rose" pulse>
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
                  ? "مركز الرد على تذاكر المتاجر"
                  : "Platform Support Desk"
                : isAr
                  ? "الدعم الفني المباشر"
                  : "Direct Technical Support"}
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
                ? "تابع مشاكل المتاجر، افحص الصور والأخطاء المسجلة، ورد مباشرة من لوحة السوبر أدمن."
                : "Inspect merchant issues, attached screenshots, and error codes directly from Super Admin."
              : isAr
                ? "افتح تذكرة دعم برقم فريد (مثال 01-2026) مع إرفاق الصور ورمز الخطأ وتابع رد الإدارة."
                : "Open uniquely numbered support tickets (e.g. 01-2026) with screenshots and error codes."}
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

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Ticket List Column */}
        <div className="space-y-3 lg:col-span-5">
          <div className="grid gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-3.5 sm:grid-cols-12">
            <div className="relative sm:col-span-7">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isAr ? "بحث برقم التذكرة 01-2026..." : "Search ID 01-2026..."}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 ps-8 pe-3 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-5">
              <CustomSelect
                size="sm"
                value={statusFilter}
                onChange={setStatusFilter}
                options={[
                  { value: "all", label: isAr ? "كل الحالات" : "All" },
                  { value: "open", label: isAr ? "مفتوحة" : "Open" },
                  { value: "in_progress", label: isAr ? "قيد المعالجة" : "In Progress" },
                  { value: "resolved", label: isAr ? "تم الحل" : "Resolved" },
                ]}
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {visibleTickets.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
                {isAr ? "لا توجد تذاكر مطابقة." : "No matching tickets found."}
              </div>
            ) : (
              visibleTickets.map((t) => {
                const active = activeTicket?.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedId(t.id)}
                    className={`w-full rounded-2xl border p-4 text-start transition cursor-pointer ${
                      active
                        ? "border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/15"
                        : "border-slate-200 bg-white hover:border-emerald-300"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        dir="ltr"
                        className="rounded-lg bg-slate-950 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-400"
                      >
                        #{t.id}
                      </span>
                      {statusBadge(t.status)}
                    </div>
                    <div className="mt-2.5 text-sm font-extrabold text-slate-950">
                      {t.title}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span>{t.tenantName}</span>
                      <span className="font-mono">{t.createdAt}</span>
                    </div>
                    {t.errorCode && (
                      <div className="mt-2 inline-flex items-center gap-1 rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-900">
                        <AlertTriangle className="h-3 w-3" />
                        {t.errorCode}
                      </div>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Active Ticket Thread & Reply Column */}
        <div className="lg:col-span-7">
          {activeTicket ? (
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
              {/* Ticket Header */}
              <div className="border-b border-slate-100 bg-slate-50/70 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        dir="ltr"
                        className="rounded-lg bg-slate-950 px-2.5 py-1 font-mono text-xs font-extrabold text-emerald-400"
                      >
                        #{activeTicket.id}
                      </span>
                      {statusBadge(activeTicket.status)}
                      {activeTicket.errorCode && (
                        <span className="rounded-lg bg-rose-100 px-2.5 py-1 font-mono text-[11px] font-bold text-rose-900">
                          {activeTicket.errorCode}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-3 text-lg font-extrabold text-slate-950">
                      {activeTicket.title}
                    </h2>
                    <div className="mt-1 text-xs text-slate-500">
                      {activeTicket.tenantName} • {activeTicket.createdBy} (
                      <span dir="ltr" className="font-mono">
                        {activeTicket.createdByUserId}
                      </span>
                      )
                    </div>
                  </div>

                  {isSuper && (
                    <div className="w-44">
                      <CustomSelect
                        size="sm"
                        value={activeTicket.status}
                        onChange={(v) =>
                          updateTicketStatus(v as SupportTicket["status"])
                        }
                        options={[
                          { value: "open", label: isAr ? "مفتوحة" : "Open" },
                          {
                            value: "in_progress",
                            label: isAr ? "قيد المعالجة" : "In Progress",
                          },
                          { value: "resolved", label: isAr ? "تم الحل" : "Resolved" },
                        ]}
                      />
                    </div>
                  )}
                </div>

                {/* Attached Screenshots */}
                {activeTicket.attachments.length > 0 && (
                  <div className="mt-4">
                    <div className="mb-1.5 text-[11px] font-bold text-slate-500">
                      {isAr ? "الصور المرفقة:" : "Attached Screenshots:"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeTicket.attachments.map((att) => (
                        <button
                          key={att.id}
                          type="button"
                          onClick={() => setLightboxUrl(att.dataUrl)}
                          className="group relative h-16 w-24 overflow-hidden rounded-xl border border-slate-200 bg-white cursor-pointer"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={att.dataUrl}
                            alt={att.name}
                            className="h-full w-full object-cover transition group-hover:scale-105"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Conversation Thread */}
              <div className="max-h-[400px] flex-1 space-y-3 overflow-y-auto bg-[#f8faf9] p-5">
                {activeTicket.messages.map((m) => {
                  const isStaff = m.senderRole === "super-admin";
                  return (
                    <div
                      key={m.id}
                      className={`rounded-2xl border p-4 text-xs leading-relaxed ${
                        isStaff
                          ? "border-emerald-200 bg-emerald-50/70"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/60">
                        <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900">
                          {isStaff ? (
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                          ) : (
                            <MessageSquare className="h-3.5 w-3.5 text-slate-500" />
                          )}
                          <span>{m.senderName}</span>
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {m.time}
                        </span>
                      </div>
                      <p className="mt-2.5 text-slate-700">{m.body}</p>
                      {m.images && m.images.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {m.images.map((img, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setLightboxUrl(img)}
                              className="h-16 w-24 overflow-hidden rounded-lg border border-slate-200 cursor-pointer"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={img}
                                alt="Attachment"
                                className="h-full w-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Live Reply Form */}
              <form
                onSubmit={handleSendReply}
                className="border-t border-slate-200 bg-white p-4 space-y-3"
              >
                {replyImages.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {replyImages.map((img, i) => (
                      <div
                        key={i}
                        className="relative h-14 w-20 overflow-hidden rounded-xl border border-slate-200"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt="Reply" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() =>
                            setReplyImages((prev) => prev.filter((_, idx) => idx !== i))
                          }
                          className="absolute top-0.5 end-0.5 rounded-full bg-slate-950/80 p-0.5 text-white cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                  <div className="flex-1">
                    <textarea
                      rows={2}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={
                        isSuper
                          ? isAr
                            ? "اكتب رد الدعم الفني للعميل..."
                            : "Write support reply to merchant..."
                          : isAr
                            ? "أضف متابعة أو توضيح على التذكرة..."
                            : "Add a follow-up message..."
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer">
                      <ImagePlus className="h-4 w-4 text-emerald-600" />
                      <span>{isAr ? "صورة" : "Image"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleImageUpload(e.target.files, "reply")}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{isAr ? "إرسال الرد" : "Send Reply"}</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
              {isAr ? "اختر تذكرة لعرض التفاصيل." : "Select a ticket to view details."}
            </div>
          )}
        </div>
      </div>

      {/* Create New Ticket Modal */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-950">
                  {isAr ? "فتح تذكرة دعم فني جديدة" : "Open New Support Ticket"}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] font-bold text-emerald-700">
                  {isAr ? "الرقم الفريد التلقائي:" : "Next Unique ID:"}{" "}
                  #{nextTicketId(tickets, 2026)}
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
                    onChange={(e) => handleImageUpload(e.target.files, "ticket")}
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

      {/* Lightbox Preview */}
      {lightboxUrl && (
        <div
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-6 backdrop-blur-sm"
        >
          <div className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl bg-white p-2 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxUrl}
              alt="Preview"
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
