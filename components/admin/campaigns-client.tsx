"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Eye, Megaphone, MessageSquare, Plus, Users, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import { PrecisionInput, StatusBadge } from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";

interface CampaignRow {
  id: string;
  name: string;
  segment: string;
  template: string;
  delivered: number;
  total: number;
  readRate: string;
  status: "completed" | "scheduled" | "active";
}

export function CampaignsClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const [modalOpen, setModalOpen] = useState(false);
  const [logsCampaign, setLogsCampaign] = useState<CampaignRow | null>(null);
  const [toast, setToast] = useState(false);

  const [campaignName, setCampaignName] = useState("");
  const [audience, setAudience] = useState("vip");
  const [template, setTemplate] = useState("ramadan_vip_flash_v2");
  const [scheduleMode, setScheduleMode] = useState("now");
  const [varValue, setVarValue] = useState(isAr ? "25% خصم حصري" : "25% VIP Offer");

  const [campaigns, setCampaigns] = useState<CampaignRow[]>([
    {
      id: "cmp-1",
      name: isAr ? "حملة إطلاق مجموعة العود الفاخرة" : "Royal Oud Collection Launch",
      segment: isAr ? "عملاء VIP (3,420)" : "VIP Buyers (3,420)",
      template: "ramadan_vip_flash_v2",
      delivered: 3402,
      total: 3420,
      readRate: "88.4%",
      status: "completed",
    },
    {
      id: "cmp-2",
      name: isAr ? "استعادة السلات المتروكة — 48 ساعة" : "Abandoned Cart Recovery - 48h",
      segment: isAr ? "سلات متروكة (890)" : "Abandoned Carts (890)",
      template: "cart_reminder_checkout",
      delivered: 884,
      total: 890,
      readRate: "91.2%",
      status: "active",
    },
    {
      id: "cmp-3",
      name: isAr ? "تذكير عروض نهاية الأسبوع" : "Weekend Flash Reminder",
      segment: isAr ? "جميع المشتركين (12,500)" : "All Opt-in Contacts (12,500)",
      template: "weekend_promo_ar",
      delivered: 0,
      total: 12500,
      readRate: "—",
      status: "scheduled",
    },
  ]);

  const audienceOptions = [
    { value: "vip", label: isAr ? "عملاء VIP (3,420 عميل)" : "VIP Buyers (3,420)", badge: "High ROI" },
    { value: "carts", label: isAr ? "السلات المتروكة (890 عميل)" : "Abandoned Carts (890)", badge: "Hot" },
    { value: "all", label: isAr ? "جميع المشتركين (12,500)" : "All Opt-in Contacts (12,500)" },
  ];

  const templateOptions = [
    { value: "ramadan_vip_flash_v2", label: "ramadan_vip_flash_v2", badge: "Marketing" },
    { value: "cart_reminder_checkout", label: "cart_reminder_checkout", badge: "Utility" },
    { value: "weekend_promo_ar", label: "weekend_promo_ar", badge: "Marketing" },
  ];

  const scheduleOptions = [
    { value: "now", label: dict.admin.campaigns.modal.sendNow },
    { value: "later", label: dict.admin.campaigns.modal.scheduleLater },
  ];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newRow: CampaignRow = {
      id: `cmp-${Date.now()}`,
      name: campaignName || (isAr ? "حملة ترويجية جديدة" : "New Broadcast Campaign"),
      segment: audienceOptions.find((a) => a.value === audience)?.label ?? audience,
      template,
      delivered: scheduleMode === "now" ? 1240 : 0,
      total: 3420,
      readRate: scheduleMode === "now" ? "64.2%" : "—",
      status: scheduleMode === "now" ? "active" : "scheduled",
    };
    setCampaigns([newRow, ...campaigns]);
    setCampaignName("");
    setModalOpen(false);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  const {
    page,
    pageSize,
    totalItems,
    totalPages,
    pageItems,
    isLoading,
    setPage,
    setPageSize,
  } = usePaginatedList(campaigns, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950">
            {dict.admin.campaigns.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{dict.admin.campaigns.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-600/20 hover:brightness-110 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>{dict.admin.campaigns.newCampaignBtn}</span>
        </button>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{dict.admin.campaigns.modal.createdToast}</span>
        </div>
      )}

      {/* Campaigns Table */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {isLoading ? (
          <TableRowsSkeleton rows={pageSize} cols={7} />
        ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/80 text-slate-500">
              <tr>
                <th className="px-5 py-4 text-start font-bold">
                  {dict.admin.campaigns.tableHeaders.name}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {dict.admin.campaigns.tableHeaders.segment}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {dict.admin.campaigns.tableHeaders.template}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {dict.admin.campaigns.tableHeaders.delivered}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {dict.admin.campaigns.tableHeaders.readRate}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {dict.admin.campaigns.tableHeaders.status}
                </th>
                <th className="px-5 py-4 text-start font-bold">
                  {isAr ? "السجل" : "Logs"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pageItems.map((cmp) => {
                const pct = cmp.total > 0 ? Math.round((cmp.delivered / cmp.total) * 100) : 0;
                return (
                  <tr key={cmp.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4 font-bold text-slate-900">{cmp.name}</td>
                    <td className="px-5 py-4 text-slate-600">{cmp.segment}</td>
                    <td className="px-5 py-4">
                      <code className="rounded-lg bg-slate-100 px-2 py-1 font-mono text-[11px] text-slate-700">
                        {cmp.template}
                      </code>
                    </td>
                    <td className="px-5 py-4">
                      <div className="w-32">
                        <div className="mb-1 flex justify-between font-mono text-[11px]">
                          <span>{cmp.delivered.toLocaleString("en-US")}</span>
                          <span className="text-slate-400">{pct}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            style={{ width: `${pct}%` }}
                            className="h-full rounded-full bg-emerald-500"
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono font-bold text-emerald-700">
                      {cmp.readRate}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge
                        tone={
                          cmp.status === "completed"
                            ? "emerald"
                            : cmp.status === "active"
                              ? "sky"
                              : "amber"
                        }
                        pulse={cmp.status === "active"}
                      >
                        {cmp.status === "completed"
                          ? dict.common.status.completed
                          : cmp.status === "active"
                            ? dict.common.status.active
                            : dict.common.status.scheduled}
                      </StatusBadge>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => setLogsCampaign(cmp)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{isAr ? "التفاصيل" : "Logs"}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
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

      {/* Modal for New Campaign */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Megaphone className="h-4 w-4" />
                </div>
                <h2 className="text-lg font-extrabold text-slate-950">
                  {dict.admin.campaigns.modal.title}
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

            <form onSubmit={handleCreate} className="mt-5 space-y-4">
              <PrecisionInput
                label={dict.admin.campaigns.modal.campaignName}
                placeholder={dict.admin.campaigns.modal.campaignNamePlaceholder}
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <CustomSelect
                  label={dict.admin.campaigns.modal.audienceSelect}
                  value={audience}
                  onChange={setAudience}
                  options={audienceOptions}
                  searchable
                  leadingIcon={<Users className="h-4 w-4" />}
                />
                <CustomSelect
                  label={dict.admin.campaigns.modal.templateSelect}
                  value={template}
                  onChange={setTemplate}
                  options={templateOptions}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <CustomSelect
                  label={dict.admin.campaigns.modal.scheduleType}
                  value={scheduleMode}
                  onChange={setScheduleMode}
                  options={scheduleOptions}
                  leadingIcon={<Calendar className="h-4 w-4" />}
                />
                <PrecisionInput
                  label={dict.admin.campaigns.modal.variablePreview}
                  value={varValue}
                  onChange={(e) => setVarValue(e.target.value)}
                />
              </div>

              {/* Live message preview */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-950">
                <div className="mb-1 font-bold text-emerald-800">WhatsApp Preview</div>
                <p>
                  {isAr
                    ? `مرحباً عميلنا المميز! استمتع الآن بعرض ${varValue} عبر Store Message.`
                    : `Hello valued customer! Enjoy your exclusive ${varValue} from Store Message.`}
                </p>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {dict.common.actions.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {dict.admin.campaigns.modal.launchBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Campaign Delivery Logs Modal */}
      {logsCampaign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-950">
                  {logsCampaign.name}
                </h2>
                <p className="text-xs text-slate-500">
                  {isAr ? "سجل التسليم الفردي للمستلمين" : "Per-Recipient Delivery Telemetry"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLogsCampaign(null)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {[
                { name: isAr ? "خالد العتيبي" : "Khaled Al-Otaibi", phone: "+966 55 391 8820", state: "Read" },
                { name: isAr ? "نورة الدوسري" : "Noura Al-Dosari", phone: "+966 50 412 7701", state: "Delivered" },
                { name: isAr ? "فيصل السبيعي" : "Faisal Al-Subaie", phone: "+966 54 882 1039", state: "Read" },
              ].map((rec) => (
                <div
                  key={rec.phone}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-950">{rec.name}</div>
                    <div dir="ltr" className="font-mono text-[11px] text-slate-500">
                      {rec.phone}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge tone={rec.state === "Read" ? "emerald" : "sky"}>
                      {rec.state}
                    </StatusBadge>
                    <Link
                      href={`/${locale}/inbox`}
                      className="inline-flex items-center gap-1 rounded-xl bg-slate-950 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-slate-800"
                    >
                      <MessageSquare className="h-3 w-3 text-emerald-400" />
                      <span>{isAr ? "فتح المحادثة" : "Open Chat"}</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
