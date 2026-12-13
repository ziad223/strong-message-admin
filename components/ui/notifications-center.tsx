"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bell,
  CheckCheck,
  FileCheck2,
  LifeBuoy,
  Server,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { StatusBadge } from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";

interface NotificationItem {
  id: string;
  category: "meta" | "system" | "support" | "inbox";
  title: string;
  description: string;
  time: string;
  read: boolean;
  href: string;
  actionLabel: string;
}

export function NotificationsCenter({
  locale,
  mode,
}: {
  locale: Locale;
  mode: "admin" | "super-admin";
}) {
  const isAr = locale === "ar";
  const isSuper = mode === "super-admin";

  const initialItems: NotificationItem[] = isSuper
    ? [
        {
          id: "sn-1",
          category: "system",
          title: isAr
            ? "ارتفاع طابور الإرسال في عقدة AP-SOUTH-01"
            : "AP-SOUTH-01 Queue Depth Reached 81%",
          description: isAr
            ? "تم تفعيل موازنة الأحمال التلقائية وتحويل 30% من حركة Webhooks إلى عقدة EU-CENTRAL-02."
            : "Auto-load balancing engaged; 30% of webhook workers shifted to EU-CENTRAL-02.",
          time: isAr ? "منذ 6 دقائق" : "6m ago",
          read: false,
          href: `/${locale}/gateways`,
          actionLabel: isAr ? "فحص البوابات" : "Inspect Gateways",
        },
        {
          id: "sn-2",
          category: "meta",
          title: isAr
            ? "ترقية تلقائية لمتجر أطياف للأزياء (100K/يوم)"
            : "Atyaf Fashion Auto-Upgraded to 100K/Day Meta Tier",
          description: isAr
            ? "حافظ المستأجر WABA-881204 على تصنيف جودة GREEN لمدة 7 أيام متواصلة."
            : "Tenant WABA-881204 maintained GREEN quality rating for 7 consecutive days.",
          time: isAr ? "منذ 24 دقيقة" : "24m ago",
          read: false,
          href: `/${locale}/tenants`,
          actionLabel: isAr ? "عرض المتاجر" : "View Tenants",
        },
        {
          id: "sn-3",
          category: "support",
          title: isAr
            ? "تذكرة دعم فني جديدة #02-2026 من مجمع رعاية الطبي"
            : "New Support Ticket #02-2026 from Riaya Medical",
          description: isAr
            ? "انخفاض تقييم جودة قالب التذكير ومرفق رمز الخطأ ERR-META-131047."
            : "Quality warning reported on reminder template with ERR-META-131047.",
          time: isAr ? "منذ ساعة" : "1h ago",
          read: false,
          href: `/${locale}/support/02-2026`,
          actionLabel: isAr ? "فتح التذكرة" : "Open Ticket",
        },
      ]
    : [
        {
          id: "an-1",
          category: "meta",
          title: isAr
            ? "تم اعتماد قالب ramadan_vip_flash_v2 من Meta"
            : "Template ramadan_vip_flash_v2 Approved by Meta",
          description: isAr
            ? "أصبح القالب جاهزاً للاستخدام الآن في حملات البث التسويقي والردود التلقائية."
            : "Your template passed Meta automated compliance checks and is ready for campaigns.",
          time: isAr ? "منذ 4 دقائق" : "4m ago",
          read: false,
          href: `/${locale}/templates`,
          actionLabel: isAr ? "استوديو القوالب" : "Open Templates",
        },
        {
          id: "an-2",
          category: "inbox",
          title: isAr
            ? "5 محادثات جديدة غير معيّنة في صندوق الفريق"
            : "5 Unassigned Conversations Waiting in Team Inbox",
          description: isAr
            ? "توجد استفسارات واردة من عملاء متجر سلة تنتظر التوزيع على موظفي المبيعات."
            : "Inbound Salla shopper inquiries are waiting for agent assignment.",
          time: isAr ? "منذ 15 دقيقة" : "15m ago",
          read: false,
          href: `/${locale}/inbox`,
          actionLabel: isAr ? "فتح الصندوق" : "Open Inbox",
        },
        {
          id: "an-3",
          category: "support",
          title: isAr
            ? "رد جديد من الدعم الفني على تذكرة #01-2026"
            : "New Support Team Reply on Ticket #01-2026",
          description: isAr
            ? "قام فريق السوبر أدمن برفع مهلة Webhook إلى 8 ثوانٍ لحسابكم."
            : "Super Admin support raised your webhook timeout limit to 8 seconds.",
          time: isAr ? "منذ 40 دقيقة" : "40m ago",
          read: false,
          href: `/${locale}/support/01-2026`,
          actionLabel: isAr ? "فتح التذكرة" : "Open Ticket",
        },
        {
          id: "an-4",
          category: "system",
          title: isAr
            ? "تنبيه Webhook: استجابة بطيئة من الخادم المستلم"
            : "Webhook Warning: Slow Callback Latency Detected",
          description: isAr
            ? "استغرق رابط الاستقبال 1,420ms في آخر حدث؛ يُنصح بمراجعة خادم المتجر."
            : "Your endpoint took 1,420ms on the last delivery attempt.",
          time: isAr ? "منذ ساعتين" : "2h ago",
          read: true,
          href: `/${locale}/developers`,
          actionLabel: isAr ? "اختبار Webhook" : "Test Webhook",
        },
        {
          id: "an-5",
          category: "meta",
          title: isAr
            ? "اكتمال حملة إطلاق مجموعة العود بنسبة قراءة 88.4%"
            : "Royal Oud Launch Campaign Completed (88.4% Read Rate)",
          description: isAr
            ? "تم تسليم 3,402 رسالة من أصل 3,420 بنجاح عبر Meta Cloud API."
            : "3,402 out of 3,420 template messages delivered successfully.",
          time: isAr ? "منذ 3 ساعات" : "3h ago",
          read: true,
          href: `/${locale}/campaigns`,
          actionLabel: isAr ? "نتائج الحملة" : "View Campaign",
        },
      ];

  const [items, setItems] = useState<NotificationItem[]>(initialItems);
  const unreadCount = items.filter((i) => !i.read).length;

  const {
    page,
    pageSize,
    totalItems,
    totalPages,
    pageItems,
    isLoading,
    setPage,
    setPageSize,
  } = usePaginatedList(items, 5);

  const markAllRead = () => {
    setItems((prev) => prev.map((i) => ({ ...i, read: true })));
  };

  const toggleRead = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, read: !i.read } : i))
    );
  };

  const categoryIcon = (cat: NotificationItem["category"]) => {
    switch (cat) {
      case "meta":
        return <FileCheck2 className="h-4 w-4 text-emerald-600" />;
      case "support":
        return <LifeBuoy className="h-4 w-4 text-amber-600" />;
      case "inbox":
        return <Bell className="h-4 w-4 text-sky-600" />;
      default:
        return <Server className="h-4 w-4 text-slate-700" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-slate-950">
              {isAr ? "الإشعارات الأساسية" : "Operational Notifications"}
            </h1>
            {unreadCount > 0 && (
              <StatusBadge tone="emerald" pulse>
                {unreadCount} {isAr ? "جديد" : "Unread"}
              </StatusBadge>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "تنبيهات التشغيل والرسائل والتذاكر (مفصولة تماماً عن سجل التدقيق والأمان)."
              : "Operational alerts for inbox, templates, and tickets (separated from security audit logs)."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/${locale}/audit`}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            {isAr ? "سجل التدقيق والأمان" : "Security Audit Log"}
          </Link>
          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-2xs transition hover:border-emerald-300 hover:bg-emerald-50/40 cursor-pointer"
          >
            <CheckCheck className="h-4 w-4 text-emerald-600" />
            <span>{isAr ? "تحديد الكل كمقروء" : "Mark All Read"}</span>
          </button>
        </div>
      </div>

      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {isLoading ? (
          <TableRowsSkeleton rows={pageSize} cols={3} />
        ) : (
          <div className="divide-y divide-slate-100">
            {pageItems.map((item) => (
              <div
                key={item.id}
                className={`flex flex-col justify-between gap-4 p-4 transition-all sm:flex-row sm:items-center sm:p-5 ${
                  !item.read ? "bg-emerald-50/35" : "bg-white"
                }`}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-100">
                    {categoryIcon(item.category)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {!item.read && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                      )}
                      <h2 className="text-sm font-extrabold text-slate-950">
                        {item.title}
                      </h2>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <div className="mt-1.5 font-mono text-[11px] text-slate-400">
                      {item.time}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleRead(item.id)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    {item.read
                      ? isAr
                        ? "غير مقروء"
                        : "Unread"
                      : isAr
                        ? "تمت القراءة"
                        : "Mark Read"}
                  </button>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-950 px-3.5 py-2 text-[11px] font-bold text-white hover:bg-slate-800 whitespace-nowrap"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                  </Link>
                </div>
              </div>
            ))}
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
