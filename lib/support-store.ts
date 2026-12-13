"use client";

import { useEffect, useState } from "react";

export interface TicketAttachment {
  id: string;
  name: string;
  dataUrl: string;
}

export interface TicketReply {
  id: string;
  senderName: string;
  senderRole: "admin" | "super-admin";
  body: string;
  images?: string[];
  time: string;
}

export interface SupportTicket {
  id: string; // e.g. "01-2026"
  title: string;
  description: string;
  category: "api" | "billing" | "meta" | "bug";
  priority: "low" | "medium" | "high" | "critical";
  status: "open" | "in_progress" | "resolved";
  errorCode?: string;
  tenantId: string;
  tenantName: string;
  createdBy: string;
  createdByUserId: string;
  createdAt: string;
  attachments: TicketAttachment[];
  messages: TicketReply[];
}

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: "01-2026",
    title: "Webhook timeout on order.created callback from Salla store",
    description:
      "After enabling HMAC signature verification, some order.created webhook deliveries returned 502 from our endpoint. Attached screenshot from Developer logs.",
    category: "api",
    priority: "high",
    status: "in_progress",
    errorCode: "ERR-WH-502",
    tenantId: "t-101",
    tenantName: "متجر نخبة العود (Nukhba Oud)",
    createdBy: "سارة المنصور",
    createdByUserId: "USR-ADM-101",
    createdAt: "2026-12-12 18:40",
    attachments: [
      {
        id: "att-1",
        name: "webhook-502-trace.jpg",
        dataUrl: "/images/integrations-hub.jpg",
      },
    ],
    messages: [
      {
        id: "m-1",
        senderName: "سارة المنصور",
        senderRole: "admin",
        body: "لاحظنا تأخر استجابة Webhook مع رمز الخطأ ERR-WH-502 عند ذروة الطلبات المسائية.",
        time: "2026-12-12 18:40",
      },
      {
        id: "m-2",
        senderName: "طارق المنصور — دعم المنصة",
        senderRole: "super-admin",
        body: "أهلاً بكِ سارة، تم فحص سجلات البوابة وتبين أن مهلة الاستجابة كانت 2 ثانية. رفعنا المهلة التلقائية لحسابكم إلى 8 ثوانٍ وننتظر تأكيدكِ بعد التجربة.",
        time: "2026-12-12 19:05",
      },
    ],
  },
  {
    id: "02-2026",
    title: "Meta template quality drop warning on campaign broadcast",
    description:
      "Template ramadan_vip_flash_v2 showed quality fluctuation warning after sending to older segment.",
    category: "meta",
    priority: "medium",
    status: "open",
    errorCode: "ERR-META-131047",
    tenantId: "t-103",
    tenantName: "مجمع رعاية الطبي (Riaya Medical)",
    createdBy: "د. فهد الدوسري",
    createdByUserId: "USR-ADM-309",
    createdAt: "2026-12-13 09:15",
    attachments: [],
    messages: [
      {
        id: "m-3",
        senderName: "د. فهد الدوسري",
        senderRole: "admin",
        body: "نرجو مراجعة تقييم الجودة لقالب التذكير الطبي وإرشادنا لإعادة ضبطه.",
        time: "2026-12-13 09:15",
      },
    ],
  },
  {
    id: "03-2026",
    title: "طلب التحقق من شحن رصيد محفظة Meta بمبلغ مخصص 1,500 ر.س",
    description:
      "تم تنفيذ عملية شحن رصيد مخصص من لوحة الفواتير ونرغب بمطابقة الرقم المرجعي الضريبي.",
    category: "billing",
    priority: "low",
    status: "resolved",
    errorCode: "ERR-BILL-REF",
    tenantId: "t-102",
    tenantName: "مجموعة أطياف للأزياء (Atyaf Fashion)",
    createdBy: "عمر الحربي",
    createdByUserId: "USR-ADM-204",
    createdAt: "2026-12-11 14:20",
    attachments: [],
    messages: [
      {
        id: "m-4",
        senderName: "عمر الحربي",
        senderRole: "admin",
        body: "مرفق رقم الفاتورة لمطابقة شحن الرصيد المخصص 1,500 ر.س.",
        time: "2026-12-11 14:20",
      },
      {
        id: "m-5",
        senderName: "طارق المنصور — دعم المنصة",
        senderRole: "super-admin",
        body: "تمت المطابقة وإصدار الفاتورة الضريبية وإضافتها لحسابكم بنجاح.",
        time: "2026-12-11 15:02",
      },
    ],
  },
];

const SUPPORT_KEY = "store_message_support_tickets_v1";

export function nextTicketId(tickets: SupportTicket[], year = 2026): string {
  const maxNum = tickets.reduce((acc, t) => {
    const part = Number.parseInt(t.id.split("-")[0] ?? "0", 10);
    return Number.isFinite(part) && part > acc ? part : acc;
  }, 0);
  const nextNum = String(maxNum + 1).padStart(2, "0");
  return `${nextNum}-${year}`;
}

export function useSupportTickets() {
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SUPPORT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SupportTicket[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setTickets(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const saveTickets = (next: SupportTicket[]) => {
    setTickets(next);
    try {
      window.localStorage.setItem(SUPPORT_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  };

  return [tickets, saveTickets] as const;
}
