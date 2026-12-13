"use client";

import { useEffect, useState } from "react";

export type SecurityAuditCategory =
  | "wallet_recharge"
  | "user_change"
  | "password_change"
  | "plan_change"
  | "admin_edit";

export interface SecurityAuditEntry {
  id: string;
  category: SecurityAuditCategory;
  actorName: string;
  actorUserId: string;
  actorRole: string;
  actionAr: string;
  actionEn: string;
  target: string;
  ip: string;
  time: string;
}

export const INITIAL_SECURITY_AUDIT: SecurityAuditEntry[] = [
  {
    id: "AUD-9120",
    category: "wallet_recharge",
    actorName: "سارة المنصور",
    actorUserId: "USR-ADM-101",
    actorRole: "Owner",
    actionAr: "شحن رصيد محفظة Meta بمبلغ +400 ر.س (Mada •••• 4421)",
    actionEn: "Recharged Meta wallet by +400 SAR (Mada •••• 4421)",
    target: "Meta Wallet",
    ip: "185.24.19.8",
    time: "2026-12-13 11:20",
  },
  {
    id: "AUD-9119",
    category: "plan_change",
    actorName: "سارة المنصور",
    actorUserId: "USR-ADM-101",
    actorRole: "Owner",
    actionAr: "تقديم طلب ترقية الباقة إلى Enterprise (سنوي)",
    actionEn: "Submitted plan upgrade request to Enterprise (Annual)",
    target: "REQ-2026-14",
    ip: "185.24.19.8",
    time: "2026-12-13 10:15",
  },
  {
    id: "AUD-9118",
    category: "user_change",
    actorName: "سارة المنصور",
    actorUserId: "USR-ADM-101",
    actorRole: "Owner",
    actionAr: "تعديل صلاحية المستخدم عمر الحربي إلى Supervisor",
    actionEn: "Updated role for Omar Al-Harbi to Supervisor",
    target: "USR-ADM-102",
    ip: "185.24.19.8",
    time: "2026-12-12 20:42",
  },
  {
    id: "AUD-9117",
    category: "password_change",
    actorName: "عمر الحربي",
    actorUserId: "USR-ADM-102",
    actorRole: "Supervisor",
    actionAr: "تحديث كلمة المرور وتأمين جلسات الدخول (2FA)",
    actionEn: "Rotated account password and verified active 2FA sessions",
    target: "USR-ADM-102",
    ip: "91.74.120.41",
    time: "2026-12-12 17:10",
  },
  {
    id: "AUD-9116",
    category: "admin_edit",
    actorName: "سارة المنصور",
    actorUserId: "USR-ADM-101",
    actorRole: "Owner",
    actionAr: "تحديث إعدادات المتجر وشعار القناة والرد الآلي",
    actionEn: "Updated store profile, channel logo, and automation webhook",
    target: "Workspace Settings",
    ip: "185.24.19.8",
    time: "2026-12-11 14:30",
  },
  {
    id: "AUD-9115",
    category: "user_change",
    actorName: "سارة المنصور",
    actorUserId: "USR-ADM-101",
    actorRole: "Owner",
    actionAr: "إضافة مستخدم جديد لمى الزهراني (Agent)",
    actionEn: "Added new workspace user Lama Al-Zahrani (Agent)",
    target: "USR-ADM-103",
    ip: "185.24.19.8",
    time: "2026-12-10 11:05",
  },
  {
    id: "AUD-9114",
    category: "wallet_recharge",
    actorName: "عمر الحربي",
    actorUserId: "USR-ADM-102",
    actorRole: "Supervisor",
    actionAr: "شحن رصيد محفظة Meta بمبلغ +1,500 ر.س (Apple Pay)",
    actionEn: "Recharged Meta wallet by +1,500 SAR (Apple Pay)",
    target: "AUD-RCG-884",
    ip: "91.74.120.41",
    time: "2026-11-28 16:05",
  },
];

const SECURITY_AUDIT_KEY = "store_message_admin_security_audit_v1";
const AUDIT_EVENT_NAME = "store-message-admin-audit-updated";

export function appendSecurityAudit(entry: Omit<SecurityAuditEntry, "id" | "ip" | "time">) {
  if (typeof window === "undefined") return;
  const fullEntry: SecurityAuditEntry = {
    ...entry,
    id: `AUD-${Math.floor(9200 + Math.random() * 799)}`,
    ip: "185.24.19.8",
    time: "2026-12-13 Now",
  };
  try {
    const raw = window.localStorage.getItem(SECURITY_AUDIT_KEY);
    const current = raw ? (JSON.parse(raw) as SecurityAuditEntry[]) : INITIAL_SECURITY_AUDIT;
    const next = [fullEntry, ...current];
    window.localStorage.setItem(SECURITY_AUDIT_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(AUDIT_EVENT_NAME, { detail: next }));
  } catch {
    // ignore storage errors
  }
  return fullEntry;
}

export function useSecurityAuditLogs() {
  const [logs, setLogs] = useState<SecurityAuditEntry[]>(INITIAL_SECURITY_AUDIT);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SECURITY_AUDIT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SecurityAuditEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setLogs(parsed);
        }
      }
    } catch {
      // ignore
    }

    const onEvent = (e: Event) => {
      const detail = (e as CustomEvent<SecurityAuditEntry[]>).detail;
      if (detail) setLogs(detail);
    };
    window.addEventListener(AUDIT_EVENT_NAME, onEvent);
    return () => window.removeEventListener(AUDIT_EVENT_NAME, onEvent);
  }, []);

  return logs;
}
