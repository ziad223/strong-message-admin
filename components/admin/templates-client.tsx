"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCheck, CheckCircle2, FileText, Image as ImageIcon, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  PrecisionInput,
  PrecisionTextarea,
  StatusBadge,
} from "@/components/ui/custom-fields";

export function TemplatesClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const [tplName, setTplName] = useState("order_shipped_express_v2");
  const [category, setCategory] = useState("UTILITY");
  const [lang, setLang] = useState(isAr ? "ar" : "en");
  const [headerType, setHeaderType] = useState("image");
  const [body, setBody] = useState(
    isAr
      ? "أهلاً {{1}}! تم شحن طلبك رقم {{2}} بنجاح وسيصلك عبر أرامكس خلال 24 ساعة."
      : "Hi {{1}}! Your order {{2}} has been dispatched via Aramex and arrives within 24h."
  );
  const [footer, setFooter] = useState("Store Message • Verified Alert");
  const [ctaText, setCtaText] = useState(isAr ? "تتبع الشحنة الآن" : "Track Shipment");
  const [submitted, setSubmitted] = useState(false);

  const categoryOptions = [
    { value: "UTILITY", label: "UTILITY", badge: isAr ? "إشعارات طلبات" : "Transactional" },
    { value: "MARKETING", label: "MARKETING", badge: isAr ? "حملات وعروض" : "Promotional" },
    { value: "AUTHENTICATION", label: "AUTHENTICATION", badge: "OTP" },
  ];

  const langOptions = [
    { value: "ar", label: "Arabic (ar)" },
    { value: "en", label: "English (en_US)" },
  ];

  const headerOptions = [
    { value: "none", label: isAr ? "بدون ترويسة" : "None" },
    { value: "image", label: isAr ? "صورة منتج / علامة" : "Image Header", icon: <ImageIcon className="h-3.5 w-3.5" /> },
    { value: "document", label: isAr ? "فاتورة PDF" : "PDF Document", icon: <FileText className="h-3.5 w-3.5" /> },
  ];

  const previewBody = body
    .replace("{{1}}", isAr ? "أحمد" : "Ahmed")
    .replace("{{2}}", "#SM-8492");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3200);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-950">
          {dict.admin.templates.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500">{dict.admin.templates.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Builder Form */}
        <form
          onSubmit={handleSubmit}
          className="min-w-0 space-y-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="text-base font-extrabold text-slate-950">
              {dict.admin.templates.studioTitle}
            </h2>
            <StatusBadge tone="emerald">{dict.common.status.approved}</StatusBadge>
          </div>

          <PrecisionInput
            label={dict.admin.templates.nameLabel}
            value={tplName}
            onChange={(e) => setTplName(e.target.value)}
            mono
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <CustomSelect
              label={dict.admin.templates.categoryLabel}
              value={category}
              onChange={setCategory}
              options={categoryOptions}
              size="sm"
            />
            <CustomSelect
              label={dict.admin.templates.languageLabel}
              value={lang}
              onChange={setLang}
              options={langOptions}
              size="sm"
            />
            <CustomSelect
              label={dict.admin.templates.headerTypeLabel}
              value={headerType}
              onChange={setHeaderType}
              options={headerOptions}
              size="sm"
            />
          </div>

          <div>
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                {dict.admin.templates.bodyLabel}
              </span>
              <div className="flex gap-1.5">
                {["{{1}}", "{{2}}"].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setBody((prev) => `${prev} ${v}`)}
                    className="rounded-lg bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                  >
                    + {v}
                  </button>
                ))}
              </div>
            </div>
            <PrecisionTextarea
              rows={4}
              maxChars={1024}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <PrecisionInput
              label={dict.admin.templates.footerLabel}
              value={footer}
              onChange={(e) => setFooter(e.target.value)}
            />
            <PrecisionInput
              label={dict.admin.templates.buttonLabel}
              value={ctaText}
              onChange={(e) => setCtaText(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span>{dict.admin.templates.submitMetaBtn}</span>
          </button>

          {submitted && (
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>{dict.admin.templates.submittedToast}</span>
            </div>
          )}
        </form>

        {/* Live WhatsApp Phone Mockup */}
        <div className="flex min-w-0 items-center justify-center rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-900 to-[#071713] p-4 sm:p-6 lg:col-span-5">
          <div className="w-full max-w-[320px] overflow-hidden rounded-[36px] border-4 border-slate-800 bg-[#efeae2] shadow-2xl">
            <div className="flex items-center justify-between bg-[#075e54] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-xs font-extrabold text-slate-950">
                  SM
                </div>
                <div>
                  <div className="text-xs font-bold">Store Message</div>
                  <div className="text-[10px] text-emerald-200">Official Business</div>
                </div>
              </div>
              <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[9px]">
                {category}
              </span>
            </div>

            <div className="p-3.5">
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {headerType === "image" && (
                  <Image
                    src="/images/feature-campaigns.jpg"
                    alt="Template media header"
                    width={640}
                    height={480}
                    className="h-32 w-full object-cover"
                  />
                )}
                {headerType === "document" && (
                  <div className="flex items-center gap-2.5 bg-slate-100 p-3 text-xs font-semibold text-slate-700">
                    <FileText className="h-5 w-5 text-emerald-600" />
                    <span>Invoice_SM-8492.pdf</span>
                  </div>
                )}

                <div className="p-3.5">
                  <p className="whitespace-pre-wrap text-xs leading-relaxed text-slate-800">
                    {previewBody}
                  </p>
                  {footer && (
                    <p className="mt-2 text-[10px] text-slate-400">{footer}</p>
                  )}
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-400">
                    <span className="font-mono">14:25</span>
                    <CheckCheck className="h-3 w-3 text-sky-500" />
                  </div>
                </div>

                {ctaText && (
                  <div className="border-t border-slate-100 py-2.5 text-center text-xs font-bold text-[#00a884]">
                    {ctaText}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
