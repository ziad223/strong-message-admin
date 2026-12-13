"use client";

import { useState } from "react";
import { CheckCircle2, Plus, Search, ShieldCheck, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  PhoneCodeInput,
  PrecisionInput,
  StatusBadge,
} from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";
import { appendSecurityAudit } from "@/lib/audit-store";

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Owner" | "Supervisor" | "Billing" | "Agent";
  status: "active" | "suspended";
  lastActive: string;
}

export function AdminUsersClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<AdminUserRow["role"]>("Agent");

  const [users, setUsers] = useState<AdminUserRow[]>([
    {
      id: "USR-ADM-101",
      name: isAr ? "سارة المنصور" : "Sarah Al-Mansoor",
      email: "sarah@nukhba.sa",
      phone: "+966 55 842 9010",
      role: "Owner",
      status: "active",
      lastActive: "Online",
    },
    {
      id: "USR-ADM-102",
      name: isAr ? "عمر الحربي" : "Omar Al-Harbi",
      email: "omar@nukhba.sa",
      phone: "+966 50 441 8821",
      role: "Supervisor",
      status: "active",
      lastActive: "18m ago",
    },
    {
      id: "USR-ADM-103",
      name: isAr ? "لمى الزهراني" : "Lama Al-Zahrani",
      email: "lama@nukhba.sa",
      phone: "+966 54 320 1190",
      role: "Agent",
      status: "active",
      lastActive: "1h ago",
    },
  ]);

  const filtered = users.filter((u) => {
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q)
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
  } = usePaginatedList(filtered, 5);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const newId = `USR-ADM-${Math.floor(110 + Math.random() * 880)}`;
    const created: AdminUserRow = {
      id: newId,
      name: name.trim(),
      email: email.trim(),
      phone: `${countryCode} ${phone || "55 000 1122"}`,
      role,
      status: "active",
      lastActive: "Invited",
    };
    setUsers([created, ...users]);
    appendSecurityAudit({
      category: "user_change",
      actorName: isAr ? "سارة المنصور" : "Sarah Al-Mansoor",
      actorUserId: "USR-ADM-101",
      actorRole: "Owner",
      actionAr: `إضافة مستخدم جديد ${created.name} بصلاحية ${created.role}`,
      actionEn: `Added new user ${created.name} with role ${created.role}`,
      target: newId,
    });
    setName("");
    setEmail("");
    setPhone("");
    setModalOpen(false);
    setToast(
      isAr
        ? `تمت إضافة المستخدم ${created.name} (${newId}) وتوثيق العملية في سجل التدقيق`
        : `User ${created.name} (${newId}) added and logged in security audit`
    );
    setTimeout(() => setToast(""), 3500);
  };

  const toggleStatus = (id: string) => {
    const targetUser = users.find((u) => u.id === id);
    const nextState = targetUser?.status === "active" ? "suspended" : "active";
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: nextState } : u))
    );
    if (targetUser) {
      appendSecurityAudit({
        category: "user_change",
        actorName: isAr ? "سارة المنصور" : "Sarah Al-Mansoor",
        actorUserId: "USR-ADM-101",
        actorRole: "Owner",
        actionAr: `${nextState === "active" ? "تفعيل" : "إيقاف"} حساب المستخدم ${targetUser.name}`,
        actionEn: `${nextState === "active" ? "Activated" : "Suspended"} user ${targetUser.name}`,
        target: targetUser.id,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950">
            {isAr ? "مستخدمو المتجر والصلاحيات" : "Workspace Users & Roles"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "أضف موظفي المبيعات والدعم والمالية بمعرف فريد لكل مستخدم لتتبع عمليات الشحن والمحادثات."
              : "Manage sales, support, and billing operators with unique user IDs for security auditing."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-lg hover:bg-slate-800 cursor-pointer"
        >
          <Plus className="h-4 w-4 text-emerald-400" />
          <span>{isAr ? "إضافة مستخدم جديد" : "Add Workspace User"}</span>
        </button>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          <span>{toast}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200/90 bg-white p-4 sm:grid-cols-12">
        <div className="relative min-w-0 sm:col-span-7">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAr ? "ابحث بالاسم، البريد، أو المعرف USR..." : "Search name, email, or USR ID..."}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 ps-10 pe-4 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="min-w-0 sm:col-span-5">
          <CustomSelect
            value={roleFilter}
            onChange={setRoleFilter}
            options={[
              { value: "all", label: isAr ? "جميع الأدوار" : "All Roles" },
              { value: "Owner", label: "Owner" },
              { value: "Supervisor", label: "Supervisor" },
              { value: "Billing", label: "Billing" },
              { value: "Agent", label: "Agent" },
            ]}
          />
        </div>
      </div>

      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {isLoading ? (
          <TableRowsSkeleton rows={pageSize} cols={5} />
        ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/90 text-slate-500">
              <tr>
                <th className="px-5 py-4 text-start font-bold">User ID</th>
                <th className="px-5 py-4 text-start font-bold">{isAr ? "المستخدم" : "User"}</th>
                <th className="px-5 py-4 text-start font-bold">{isAr ? "الجوال" : "Phone"}</th>
                <th className="px-5 py-4 text-start font-bold">{isAr ? "الدور" : "Role"}</th>
                <th className="px-5 py-4 text-start font-bold">{isAr ? "الحالة" : "Status"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pageItems.map((u) => (
                <tr key={u.id} className="hover:bg-emerald-50/30">
                  <td className="px-5 py-4 font-mono font-bold text-emerald-700">{u.id}</td>
                  <td className="px-5 py-4">
                    <div className="font-bold text-slate-950">{u.name}</div>
                    <div className="text-[11px] text-slate-500">{u.email}</div>
                  </td>
                  <td dir="ltr" className="px-5 py-4 font-mono text-slate-600">{u.phone}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold">
                      <ShieldCheck className="h-3 w-3 text-emerald-600" />
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => toggleStatus(u.id)}
                      className="cursor-pointer"
                    >
                      <StatusBadge
                        tone={u.status === "active" ? "emerald" : "rose"}
                        pulse={u.status === "active"}
                      >
                        {u.status === "active"
                          ? isAr ? "نشط" : "Active"
                          : isAr ? "موقوف" : "Suspended"}
                      </StatusBadge>
                    </button>
                  </td>
                </tr>
              ))}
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-extrabold text-slate-950">
                {isAr ? "إضافة مستخدم جديد للمتجر" : "Add Workspace Member"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="mt-5 space-y-4">
              <PrecisionInput
                required
                label={isAr ? "الاسم الكامل" : "Full Name"}
                placeholder={isAr ? "مثال: ريم الدوسري" : "Reem Al-Dosari"}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <PrecisionInput
                required
                type="email"
                label={isAr ? "البريد الإلكتروني" : "Work Email"}
                placeholder="member@nukhba.sa"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <PhoneCodeInput
                label={isAr ? "رقم الجوال" : "Phone"}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={phone}
                onChange={setPhone}
              />
              <CustomSelect
                label={isAr ? "الصلاحية" : "Role"}
                value={role}
                onChange={(v) => setRole(v as AdminUserRow["role"])}
                options={[
                  { value: "Owner", label: isAr ? "مالك (Owner)" : "Owner" },
                  { value: "Supervisor", label: isAr ? "مشرف (Supervisor)" : "Supervisor" },
                  { value: "Billing", label: isAr ? "مالية وشحن (Billing)" : "Billing" },
                  { value: "Agent", label: isAr ? "موظف خدمة عملاء (Agent)" : "Agent" },
                ]}
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {isAr ? "حفظ وإرسال الدعوة" : "Save & Invite"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
