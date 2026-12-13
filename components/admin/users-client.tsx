"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  Plus,
  Search,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  PhoneCodeInput,
  PrecisionInput,
  StatusBadge,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";
import { appendSecurityAudit } from "@/lib/audit-store";
import {
  type AdminUserRole,
  type AdminUserRow,
  useAdminUsersStore,
} from "@/lib/admin-users-store";

export function AdminUsersClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [users, setUsers] = useAdminUsersStore();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [toast, setToast] = useState("");

  const filtered = users.filter((u) => {
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.nameEn.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q)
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

  const toggleStatus = (id: string) => {
    const targetUser = users.find((u) => u.id === id);
    if (!targetUser) return;
    const nextState = targetUser.status === "active" ? "suspended" : "active";
    setUsers(
      users.map((u) => (u.id === id ? { ...u, status: nextState } : u))
    );
    appendSecurityAudit({
      category: "user_change",
      actorName: isAr ? "سارة المنصور" : "Sarah Al-Mansoor",
      actorUserId: "USR-ADM-101",
      actorRole: "Owner",
      actionAr: `${nextState === "active" ? "تفعيل" : "إيقاف"} حساب المستخدم ${targetUser.name}`,
      actionEn: `${nextState === "active" ? "Activated" : "Suspended"} workspace user ${targetUser.nameEn}`,
      target: targetUser.id,
    });
    setToast(
      isAr
        ? `تم تحديث حالة المستخدم ${targetUser.name} (${targetUser.id}) وتوثيق الإجراء في سجل التدقيق`
        : `Updated status for ${targetUser.nameEn} (${targetUser.id}) and logged to audit`
    );
    setTimeout(() => setToast(""), 3200);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
            <Users className="h-3.5 w-3.5" />
            <span>{isAr ? "فريق عمل المتجر فقط" : "Store Admin Workspace Team"}</span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-950">
            {isAr ? "مستخدمو لوحة التاجر والصلاحيات" : "Admin Users & Permissions"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "إدارة وإنشاء حسابات فريق المتجر الذي يستخدم لوحة الأدمن بمعرف فريد لكل مستخدم لتتبع الشحن والمحادثات."
              : "Manage and create store team accounts with unique USR-ADM IDs for inbox and wallet auditing."}
          </p>
        </div>

        <Link
          href={`/${locale}/users/new`}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-slate-800"
        >
          <Plus className="h-4 w-4 text-emerald-400" />
          <span>{isAr ? "إنشاء مستخدم جديد" : "Create Admin User"}</span>
        </Link>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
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
            placeholder={
              isAr
                ? "ابحث بالاسم، البريد، القسم، أو المعرف USR-ADM..."
                : "Search name, email, department, or USR-ADM ID..."
            }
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
          <TableRowsSkeleton rows={pageSize} cols={6} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/90 text-slate-500">
                <tr>
                  <th className="px-5 py-4 text-start font-bold">User ID</th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "المستخدم" : "User"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "القسم" : "Department"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "الدور" : "Role"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">2FA</th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "الحالة" : "Status"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageItems.map((u) => (
                  <tr key={u.id} className="hover:bg-emerald-50/30">
                    <td className="px-5 py-4 font-mono font-bold text-emerald-700">
                      {u.id}
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-bold text-slate-950">
                        {isAr ? u.name : u.nameEn}
                      </div>
                      <div className="text-[11px] text-slate-500">{u.email}</div>
                      <div dir="ltr" className="font-mono text-[10px] text-slate-400">
                        {u.phone}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{u.department}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold">
                        <ShieldCheck className="h-3 w-3 text-emerald-600" />
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge tone={u.twoFactorRequired ? "emerald" : "slate"}>
                        {u.twoFactorRequired
                          ? isAr
                            ? "مطلوب"
                            : "Required"
                          : isAr
                            ? "اختياري"
                            : "Optional"}
                      </StatusBadge>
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
                            ? isAr
                              ? "نشط"
                              : "Active"
                            : isAr
                              ? "موقوف"
                              : "Suspended"}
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
    </div>
  );
}

export function AdminCreateUserClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const router = useRouter();
  const [users, setUsers] = useAdminUsersStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<AdminUserRole>("Agent");
  const [department, setDepartment] = useState("Unified Inbox Team");
  const [twoFactorRequired, setTwoFactorRequired] = useState(true);
  const [passwordMode, setPasswordMode] = useState<"invite" | "temp">("invite");
  const [tempPassword, setTempPassword] = useState("");
  const [createdUser, setCreatedUser] = useState<AdminUserRow | null>(null);

  const roleCapabilities: Record<AdminUserRole, string[]> = {
    Owner: isAr
      ? [
          "تحكم كامل في لوحة المتجر، الإعدادات، ومفاتيح API",
          "إدارة المستخدمين والصلاحيات ومراجعة سجل التدقيق الأمني",
          "شحن محفظة Meta وتقديم طلبات تجديد أو ترقية الباقة",
        ]
      : [
          "Full access to workspace settings, API keys, and Webhooks",
          "Manage team users and inspect full security audit logs",
          "Top up Meta wallet & submit plan renewal/upgrade requests",
        ],
    Supervisor: isAr
      ? [
          "متابعة جميع محادثات الفريق وتوزيعها في الصندوق الموحد",
          "إطلاق الحملات التسويقية وإنشاء قوالب Meta والشات بوت",
          "عرض تقارير الأداء وشحن المحفظة مع تسجيل معرفه بالتدقيق",
        ]
      : [
          "Monitor and reassign all shared inbox team conversations",
          "Launch broadcast campaigns, Meta templates & flow builders",
          "Inspect analytics and recharge wallet (audit logged)",
        ],
    Billing: isAr
      ? [
          "شحن رصيد محفظة Meta بمبالغ محددة أو مخصصة بالريال",
          "تحميل الفواتير الضريبية ومتابعة استهلاك الباقة",
          "رفع تذاكر الدعم المالي والفوترة",
        ]
      : [
          "Recharge Meta conversation wallet (fixed or custom SAR)",
          "Download tax invoices and monitor plan usage quotas",
          "Open billing-related support tickets",
        ],
    Agent: isAr
      ? [
          "الرد على محادثات العملاء المسندة إليه في الصندوق الموحد",
          "إضافة الملاحظات الداخلية وإرسال القوالب المعتمدة",
          "تصفح ملفات العملاء (CRM) المرتبطة بالطلبات",
        ]
      : [
          "Reply to assigned customer threads in Shared Inbox",
          "Add internal team notes and send approved templates",
          "View customer CRM profiles and linked orders",
        ],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const newId = `USR-ADM-${101 + users.length}`;
    const created: AdminUserRow = {
      id: newId,
      name: name.trim(),
      nameEn: name.trim(),
      email: email.trim(),
      phone: `${countryCode} ${phone.trim() || "55 000 1122"}`,
      role,
      department,
      twoFactorRequired,
      status: "active",
      lastActive: passwordMode === "invite" ? "Invited" : "Pending First Login",
      createdAt: "2026-12-13",
    };

    setUsers([created, ...users]);
    appendSecurityAudit({
      category: "user_change",
      actorName: isAr ? "سارة المنصور" : "Sarah Al-Mansoor",
      actorUserId: "USR-ADM-101",
      actorRole: "Owner",
      actionAr: `إنشاء مستخدم جديد في لوحة المتجر: ${created.name} (${created.role})`,
      actionEn: `Created new Admin panel user: ${created.nameEn} (${created.role})`,
      target: newId,
    });
    setCreatedUser(created);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href={`/${locale}/users`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{isAr ? "العودة لقائمة مستخدمي المتجر" : "Back to Admin Users"}</span>
          </Link>
          <h1 className="mt-3 text-2xl font-extrabold text-slate-950">
            {isAr ? "إنشاء مستخدم جديد للوحة التاجر" : "Create New Admin Panel User"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "أنشئ حساب مستخدم لفريق متجرك (مبيعات، خدمة عملاء، مالية، أو مالك) مع توثيق الإنشاء في سجل التدقيق."
              : "Create an account for your storefront team member with role permissions and automatic audit logging."}
          </p>
        </div>
      </div>

      {createdUser && (
        <div className="flex flex-col justify-between gap-3 rounded-3xl border border-emerald-300 bg-emerald-50 p-4 text-xs font-bold text-emerald-950 sm:flex-row sm:items-center sm:p-5">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
            <span>
              {isAr
                ? `تم إنشاء المستخدم ${createdUser.name} (${createdUser.id}) بنجاح وتوثيق العملية في سجل التدقيق الأمني.`
                : `User ${createdUser.nameEn} (${createdUser.id}) created and recorded in Security Audit Log.`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => router.push(`/${locale}/users`)}
            className="shrink-0 rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
          >
            {isAr ? "عرض في جدول المستخدمين" : "View Users Table"}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="min-w-0 space-y-5 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
              <UserPlus className="h-4 w-4 text-emerald-600" />
              <span>{isAr ? "بيانات مستخدم المتجر" : "Team Member Account Info"}</span>
            </h2>
            <StatusBadge tone="emerald">Store Workspace User</StatusBadge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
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
              label={isAr ? "البريد الإلكتروني للعمل" : "Work Email"}
              placeholder="member@nukhba.sa"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leadingIcon={<Mail className="h-4 w-4" />}
            />
            <PhoneCodeInput
              label={isAr ? "رقم الجوال" : "Phone Number"}
              countryCode={countryCode}
              onCountryCodeChange={setCountryCode}
              value={phone}
              onChange={setPhone}
            />
            <CustomSelect
              label={isAr ? "القسم" : "Department"}
              value={department}
              onChange={setDepartment}
              options={[
                { value: "Unified Inbox Team", label: isAr ? "فريق المحادثات الموحد" : "Unified Inbox Team" },
                { value: "Sales & Customer Care", label: isAr ? "المبيعات وخدمة العملاء" : "Sales & Customer Care" },
                { value: "Finance & Wallet", label: isAr ? "المالية والشحن" : "Finance & Wallet" },
                { value: "Executive & Store Admin", label: isAr ? "إدارة المتجر" : "Executive & Store Admin" },
              ]}
            />
          </div>

          <CustomSelect
            label={isAr ? "الصلاحية في لوحة التاجر" : "Workspace Role"}
            value={role}
            onChange={(v) => setRole(v as AdminUserRole)}
            options={[
              { value: "Owner", label: isAr ? "مالك المتجر (Owner)" : "Owner" },
              { value: "Supervisor", label: isAr ? "مشرف مبيعات ودعم (Supervisor)" : "Supervisor" },
              { value: "Billing", label: isAr ? "مالية وشحن رصيد (Billing)" : "Billing" },
              { value: "Agent", label: isAr ? "موظف خدمة عملاء (Agent)" : "Agent" },
            ]}
          />

          <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="text-xs font-extrabold text-slate-900">
              {isAr ? "إعداد الدخول وكلمة المرور" : "Sign-in & Password Provisioning"}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPasswordMode("invite")}
                className={`rounded-xl border px-3.5 py-2.5 text-start text-xs font-bold transition cursor-pointer ${
                  passwordMode === "invite"
                    ? "border-emerald-500 bg-white text-emerald-950 shadow-2xs"
                    : "border-slate-200 bg-slate-100/60 text-slate-600"
                }`}
              >
                {isAr ? "إرسال رابط تفعيل لتعيين كلمة المرور" : "Email Activation Link"}
              </button>
              <button
                type="button"
                onClick={() => setPasswordMode("temp")}
                className={`rounded-xl border px-3.5 py-2.5 text-start text-xs font-bold transition cursor-pointer ${
                  passwordMode === "temp"
                    ? "border-emerald-500 bg-white text-emerald-950 shadow-2xs"
                    : "border-slate-200 bg-slate-100/60 text-slate-600"
                }`}
              >
                {isAr ? "تعيين كلمة مرور مبدئية" : "Set Initial Password"}
              </button>
            </div>

            {passwordMode === "temp" && (
              <PrecisionInput
                type="password"
                label={isAr ? "كلمة المرور المبدئية" : "Initial Password"}
                placeholder="••••••••••••"
                value={tempPassword}
                onChange={(e) => setTempPassword(e.target.value)}
                leadingIcon={<Lock className="h-4 w-4" />}
              />
            )}

            <ToggleSwitch
              checked={twoFactorRequired}
              onChange={setTwoFactorRequired}
              label={
                isAr
                  ? "تفعيل المصادقة الثنائية (2FA) لحساب الموظف"
                  : "Require Two-Factor Auth (2FA) for this user"
              }
            />
          </div>

          <div className="flex flex-wrap justify-end gap-2.5 pt-2">
            <Link
              href={`/${locale}/users`}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              {isAr ? "إلغاء" : "Cancel"}
            </Link>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 text-xs font-bold text-white shadow-lg hover:bg-slate-800 cursor-pointer"
            >
              <KeyRound className="h-4 w-4 text-emerald-400" />
              <span>{isAr ? "إنشاء المستخدم وحفظ الصلاحية" : "Create User & Save Role"}</span>
            </button>
          </div>
        </form>

        <div className="min-w-0 space-y-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-950">
              {isAr ? "صلاحيات الدور المختار" : "Role Capabilities"}
            </h3>
            <span className="rounded-lg bg-emerald-100 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-900">
              {role}
            </span>
          </div>

          <ul className="space-y-2.5 text-xs text-slate-700">
            {roleCapabilities[role].map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-3"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 text-[11px] leading-relaxed text-amber-950">
            {isAr
              ? "يُمنح كل مستخدم معرفاً فريداً (USR-ADM-...) ويُسجَّل إنشاؤه أو أي عملية شحن يقوم بها في سجل التدقيق والأمان."
              : "Every created member receives a unique USR-ADM ID tracked automatically in Security Audit Log."}
          </div>
        </div>
      </div>
    </div>
  );
}
