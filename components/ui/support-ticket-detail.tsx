"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ImagePlus,
  Lock,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import { StatusBadge } from "@/components/ui/custom-fields";
import { type SupportTicket, useSupportTickets } from "@/lib/support-store";

interface SupportTicketDetailProps {
  locale: Locale;
  ticketId: string;
  mode: "admin" | "super-admin";
}

export function SupportTicketDetail({
  locale,
  ticketId,
  mode,
}: SupportTicketDetailProps) {
  const isAr = locale === "ar";
  const isSuper = mode === "super-admin";
  const [tickets, setTickets] = useSupportTickets();
  const [replyText, setReplyText] = useState("");
  const [replyImages, setReplyImages] = useState<string[]>([]);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState("");

  const ticket = tickets.find((t) => t.id === ticketId) ?? null;

  if (!ticket) {
    return (
      <div className="space-y-4">
        <Link
          href={`/${locale}/support`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span>{isAr ? "العودة لقائمة التذاكر" : "Back to Support Tickets"}</span>
        </Link>
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm font-bold text-slate-600">
          {isAr ? `التذكرة #${ticketId} غير موجودة.` : `Ticket #${ticketId} was not found.`}
        </div>
      </div>
    );
  }

  const isClosed = ticket.status === "resolved";

  const handleImageUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = typeof reader.result === "string" ? reader.result : "";
        if (res) setReplyImages((prev) => [...prev, res]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!isSuper && isClosed) || (!replyText.trim() && replyImages.length === 0)) {
      return;
    }

    const newReply = {
      id: `m-${Date.now()}`,
      senderName: isSuper ? "طارق المنصور — دعم المنصة" : "سارة المنصور",
      senderRole: mode,
      body: replyText.trim() || (isAr ? "مرفق صورة توضيحية" : "Attached screenshot"),
      images: replyImages.length > 0 ? replyImages : undefined,
      time: "Now",
    };

    setTickets(
      tickets.map((t) =>
        t.id === ticket.id
          ? {
              ...t,
              status:
                isSuper && t.status === "open"
                  ? ("in_progress" as const)
                  : t.status,
              messages: [...t.messages, newReply],
            }
          : t
      )
    );
    setReplyText("");
    setReplyImages([]);
  };

  // ONLY Super Admin can change ticket status / close ticket
  const updateStatusBySuper = (nextStatus: SupportTicket["status"]) => {
    if (!isSuper) return;
    setTickets(
      tickets.map((t) => (t.id === ticket.id ? { ...t, status: nextStatus } : t))
    );
    setStatusBanner(
      nextStatus === "resolved"
        ? isAr
          ? `تم إغلاق التذكرة #${ticket.id} بنجاح`
          : `Ticket #${ticket.id} closed & resolved`
        : isAr
          ? `تم تحديث حالة التذكرة #${ticket.id}`
          : `Ticket #${ticket.id} status updated`
    );
    setTimeout(() => setStatusBanner(""), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/${locale}/support`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span>{isAr ? "العودة لقائمة التذاكر" : "Back to Tickets List"}</span>
        </Link>

        {/* ONLY Super Admin has permission to close/reopen/manage ticket status */}
        {isSuper && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="w-full sm:w-44">
              <CustomSelect
                size="sm"
                value={ticket.status}
                onChange={(v) => updateStatusBySuper(v as SupportTicket["status"])}
                options={[
                  { value: "open", label: isAr ? "مفتوحة" : "Open" },
                  { value: "in_progress", label: isAr ? "قيد المعالجة" : "In Progress" },
                  { value: "resolved", label: isAr ? "مغلقة / تم الحل" : "Closed & Resolved" },
                ]}
              />
            </div>

            {!isClosed ? (
              <button
                type="button"
                onClick={() => updateStatusBySuper("resolved")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                <Lock className="h-3.5 w-3.5 text-emerald-400" />
                <span>{isAr ? "إغلاق المحادثة (تم الحل)" : "Close & Resolve Ticket"}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => updateStatusBySuper("open")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isAr ? "إعادة فتح التذكرة" : "Reopen Ticket"}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {statusBanner && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* Ticket Summary Header */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span
            dir="ltr"
            className="rounded-lg bg-slate-950 px-3 py-1 font-mono text-xs font-extrabold text-emerald-400"
          >
            #{ticket.id}
          </span>
          {ticket.status === "resolved" ? (
            <StatusBadge tone="slate">
              <Lock className="h-3 w-3" />
              {isAr ? "مغلقة بواسطة السوبر أدمن" : "Closed by Super Admin"}
            </StatusBadge>
          ) : ticket.status === "in_progress" ? (
            <StatusBadge tone="amber" pulse>
              {isAr ? "قيد المعالجة" : "In Progress"}
            </StatusBadge>
          ) : (
            <StatusBadge tone="emerald" pulse>
              {isAr ? "مفتوحة" : "Open"}
            </StatusBadge>
          )}
          {ticket.errorCode && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-rose-100 px-2.5 py-1 font-mono text-[11px] font-bold text-rose-900">
              <AlertTriangle className="h-3 w-3" />
              {ticket.errorCode}
            </span>
          )}
        </div>

        <h1 className="mt-3 text-xl font-extrabold text-slate-950 sm:text-2xl">
          {ticket.title}
        </h1>
        <div className="mt-1.5 text-xs text-slate-500">
          {ticket.tenantName} • {ticket.createdBy} (
          <span dir="ltr" className="font-mono">
            {ticket.createdByUserId}
          </span>
          ) • <span className="font-mono">{ticket.createdAt}</span>
        </div>

        {ticket.attachments.length > 0 && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="mb-2 text-[11px] font-bold text-slate-500">
              {isAr ? "الصور المرفقة مع التذكرة:" : "Attached Screenshots:"}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {ticket.attachments.map((att) => (
                <button
                  key={att.id}
                  type="button"
                  onClick={() => setLightboxUrl(att.dataUrl)}
                  className="group relative h-20 w-28 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 cursor-pointer"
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

      {/* Ticket Thread & Reply Section */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        <div className="space-y-3 bg-[#f8faf9] p-5 sm:p-6">
          {ticket.messages.map((m) => {
            const isStaff = m.senderRole === "super-admin";
            return (
              <div
                key={m.id}
                className={`rounded-2xl border p-4 text-xs leading-relaxed ${
                  isStaff
                    ? "border-emerald-200 bg-emerald-50/75"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-2">
                  <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900">
                    {isStaff ? (
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                    ) : (
                      <MessageSquare className="h-3.5 w-3.5 text-slate-500" />
                    )}
                    <span>{m.senderName}</span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{m.time}</span>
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
                          alt="Reply attachment"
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

        {/* Locked Notice for Admin when ticket is closed by Super Admin */}
        {!isSuper && isClosed ? (
          <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 p-4 text-xs font-bold text-slate-700 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex min-w-0 items-center gap-2">
              <Lock className="h-4 w-4 shrink-0 text-slate-500" />
              <span>
                {isAr
                  ? "تم إغلاق هذه التذكرة من قِبل الدعم الفني (السوبر أدمن) ولا يمكن إضافة ردود جديدة عليها."
                  : "This ticket has been closed by Super Admin support and is now locked."}
              </span>
            </div>
            <Link
              href={`/${locale}/support`}
              className="shrink-0 rounded-xl bg-slate-950 px-3.5 py-2 text-center text-[11px] font-bold text-white whitespace-nowrap"
            >
              {isAr ? "فتح تذكرة جديدة" : "New Ticket"}
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSendReply}
            className="space-y-3 border-t border-slate-200 bg-white p-4 sm:p-5"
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
              <div className="min-w-0 flex-1">
                <textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={
                    isSuper
                      ? isAr
                        ? "اكتب رد فريق الدعم للعميل..."
                        : "Write support reply to merchant..."
                      : isAr
                        ? "أضف رسالة أو متابعة على التذكرة..."
                        : "Write follow-up message..."
                  }
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer">
                  <ImagePlus className="h-4 w-4 text-emerald-600" />
                  <span>{isAr ? "رفع صورة" : "Image"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleImageUpload(e.target.files)}
                    className="hidden"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{isAr ? "إرسال الرد" : "Send Reply"}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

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
