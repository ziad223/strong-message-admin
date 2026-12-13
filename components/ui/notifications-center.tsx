"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bell,
  CheckCheck,
  CreditCard,
  FileCheck2,
  Server,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { StatusBadge } from "@/components/ui/custom-fields";

interface NotificationItem {
  id: string;
  category: "meta" | "system" | "billing" | "inbox";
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
          href: `/${locale}/super-admin/gateways`,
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
          href: `/${locale}/super-admin/tenants`,
          actionLabel: isAr ? "عرض المتاجر" : "View Tenants",
        },
        {
          id: "sn-3",
          category: "billing",
          title: isAr
            ? "إيقاف مؤقت للمتجر WABA-109482 بسبب استنفاد الحصة"
            : "Tenant WABA-109482 Suspended on Quota Limit",
          description: isAr
            ? "استهلك متجر وميض كامل رصيد باقة الانطلاقة (5,000 محادثة) وتم إرسال تنبيه الترقية."
            : "Wameed Electronics reached 100% of Starter quota (5,000 conversations).",
          time: isAr ? "منذ ساعة" : "1h ago",
          read: false,
          href: `/${locale}/super-admin/tenants`,
          actionLabel: isAr ? "تعديل الحصة" : "Adjust Quota",
        },
        {
          id: "sn-4",
          category: "system",
          title: isAr
            ? "نشر تحديث باقات الموقع بالريال السعودي"
            : "Published Website SAR Pricing Rules",
          description: isAr
            ? "تم تحديث أسعار الباقات الثلاث وتفعيل كود الخصم SAUDI20 بنجاح."
            : "Updated all 3 website plans in SAR and activated promo code SAUDI20.",
          time: isAr ? "منذ 3 ساعات" : "3h ago",
          read: true,
          href: `/${locale}/super-admin/plans`,
          actionLabel: isAr ? "الباقات" : "View Plans",
        },
      ]
    : [
        {
          id: "an-audit-901",
          category: "billing",
          title: isAr
            ? "تدقيق أمني: شحن رصيد +400 ر.س بواسطة سارة المنصور"
            : "Security Audit: +400 SAR Recharged by Sarah Al-Mansoor",
          description: isAr
            ? "تمت عملية الشحن عبر Mada •••• 4421 وتوثيقها بالمعرف AUD-RCG-901 للمستخدم USR-ADM-101."
            : "Recharged via Mada •••• 4421 and logged under Ref AUD-RCG-901 for user USR-ADM-101.",
          time: isAr ? "منذ 12 دقيقة" : "12m ago",
          read: false,
          href: `/${locale}/billing`,
          actionLabel: isAr ? "سجل التدقيق المالي" : "View Billing Audit",
        },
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
          category: "billing",
          title: isAr
            ? "اكتمال حملة إطلاق مجموعة العود بنسبة قراءة 88.4%"
            : "Royal Oud Launch Campaign Completed (88.4% Read Rate)",
          description: isAr
            ? "تم تسليم 3,402 رسالة من أصل 3,420 بنجاح عبر Meta Cloud API."
            : "3,402 out of 3,420 template messages delivered successfully.",
          time: isAr ? "منذ 40 دقيقة" : "40m ago",
          read: false,
          href: `/${locale}/campaigns`,
          actionLabel: isAr ? "نتائج الحملة" : "View Campaign",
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
      ];

  const [items, setItems] = useState<NotificationItem[]>(initialItems);

  useEffect(() => {
    if (isSuper) return;
    try {
      const raw = window.localStorage.getItem("store_message_admin_audit_notifs_v1");
      if (raw) {
        const parsed = JSON.parse(raw) as NotificationItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setItems([...parsed, ...initialItems]);
        }
      }
    } catch {
      // ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const unreadCount = items.filter((i) => !i.read).length;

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
      case "billing":
        return <CreditCard className="h-4 w-4 text-amber-600" />;
      case "inbox":
        return <Bell className="h-4 w-4 text-sky-600" />;
      default:
        return <Server className="h-4 w-4 text-rose-600" />;
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl min-w-0 space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
              {isAr ? "الإشعارات" : "Notifications"}
            </h1>
            <StatusBadge tone={unreadCount > 0 ? "emerald" : "slate"} pulse={unreadCount > 0}>
              {unreadCount} {isAr ? "جديد" : "Unread"}
            </StatusBadge>
          </div>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            {isSuper
              ? isAr
                ? "آخر تنبيهات المنصة وحالة البوابات والمتاجر."
                : "Latest platform alerts across gateways and tenants."
              : isAr
                ? "آخر التحديثات حول القوالب، المحادثات، والحملات."
                : "Latest updates on templates, inbox threads, and campaigns."}
          </p>
        </div>

        <button
          type="button"
          onClick={markAllRead}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-2xs hover:bg-emerald-50 hover:text-emerald-800 sm:w-auto cursor-pointer"
        >
          <CheckCheck className="h-4 w-4 text-emerald-600" />
          <span>{isAr ? "تحديد الكل كمقروء" : "Mark All Read"}</span>
        </button>
      </div>

      {/* Clean Responsive Notifications List */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-3xl border p-4 transition sm:p-5 ${
              item.read
                ? "border-slate-200/85 bg-white/90"
                : "border-emerald-300 bg-white shadow-sm ring-2 ring-emerald-500/10"
            }`}
          >
            {/* Top Row: Icon + Time + Status */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                  {categoryIcon(item.category)}
                </div>
                <span className="font-mono text-[11px] font-medium text-slate-400">
                  {item.time}
                </span>
              </div>

              {!item.read && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {isAr ? "جديد" : "New"}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="mt-3 min-w-0">
              <h2 className="break-words text-sm font-extrabold leading-snug text-slate-950 sm:text-[15px]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>

            {/* Responsive Actions Footer */}
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 sm:flex sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={() => toggleRead(item.id)}
                className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 sm:w-auto cursor-pointer"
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
                className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-slate-950 px-3.5 py-2 text-[11px] font-bold text-white hover:bg-slate-800 sm:w-auto"
              >
                <span>{item.actionLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
