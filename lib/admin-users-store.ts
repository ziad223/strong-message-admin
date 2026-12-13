"use client";

import { useEffect, useState } from "react";

export type AdminUserRole = "Owner" | "Supervisor" | "Billing" | "Agent";

export interface AdminUserRow {
  id: string;
  name: string;
  nameEn: string;
  email: string;
  phone: string;
  role: AdminUserRole;
  department: string;
  twoFactorRequired: boolean;
  status: "active" | "suspended";
  lastActive: string;
  createdAt: string;
}

export const INITIAL_ADMIN_USERS: AdminUserRow[] = [
  {
    id: "USR-ADM-101",
    name: "سارة المنصور",
    nameEn: "Sarah Al-Mansoor",
    email: "sarah@nukhba.sa",
    phone: "+966 55 842 9010",
    role: "Owner",
    department: "Executive & Store Admin",
    twoFactorRequired: true,
    status: "active",
    lastActive: "Online",
    createdAt: "2026-01-15",
  },
  {
    id: "USR-ADM-102",
    name: "عمر الحربي",
    nameEn: "Omar Al-Harbi",
    email: "omar@nukhba.sa",
    phone: "+966 50 441 8821",
    role: "Supervisor",
    department: "Sales & Customer Care",
    twoFactorRequired: true,
    status: "active",
    lastActive: "18m ago",
    createdAt: "2026-02-20",
  },
  {
    id: "USR-ADM-103",
    name: "لمى الزهراني",
    nameEn: "Lama Al-Zahrani",
    email: "lama@nukhba.sa",
    phone: "+966 54 320 1190",
    role: "Agent",
    department: "Unified Inbox Team",
    twoFactorRequired: false,
    status: "active",
    lastActive: "1h ago",
    createdAt: "2026-06-11",
  },
  {
    id: "USR-ADM-104",
    name: "ماجد العتيبي",
    nameEn: "Majed Al-Otaibi",
    email: "billing@nukhba.sa",
    phone: "+966 55 710 4920",
    role: "Billing",
    department: "Finance & Wallet",
    twoFactorRequired: true,
    status: "active",
    lastActive: "3h ago",
    createdAt: "2026-09-02",
  },
];

const STORAGE_KEY = "store_message_admin_users_v1";
const EVENT_NAME = "store-message-admin-users-updated";

export function useAdminUsersStore(): [
  AdminUserRow[],
  (next: AdminUserRow[]) => void,
] {
  const [users, setUsers] = useState<AdminUserRow[]>(INITIAL_ADMIN_USERS);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AdminUserRow[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setUsers(parsed);
        }
      }
    } catch {
      // ignore
    }

    const onSync = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          setUsers(JSON.parse(raw) as AdminUserRow[]);
        }
      } catch {
        // ignore
      }
    };

    window.addEventListener(EVENT_NAME, onSync);
    window.addEventListener("storage", onSync);
    return () => {
      window.removeEventListener(EVENT_NAME, onSync);
      window.removeEventListener("storage", onSync);
    };
  }, []);

  const updateUsers = (next: AdminUserRow[]) => {
    setUsers(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // ignore
    }
  };

  return [users, updateUsers];
}
