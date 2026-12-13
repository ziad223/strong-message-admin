"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  BellRing,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  CreditCard,
  Database,
  Globe,
  HardDrive,
  KeyRound,
  Laptop,
  LifeBuoy,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  CopyField,
  PhoneCodeInput,
  PrecisionInput,
  PrecisionTextarea,
  StatusBadge,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import { ImagePickerCard } from "@/components/ui/image-picker";
import { usePlatformConfig } from "@/lib/platform-config";
import { appendSecurityAudit } from "@/lib/audit-store";

interface ProfileClientProps {
  locale: Locale;
  mode?: "admin" | "super-admin";
}

interface PlanRequestRow {
  id: string;
  type: "renew" | "change";
  planId: string;
  planName: string;
  cycle: "monthly" | "annual";
  notes: string;
  status: "pending" | "approved";
  date: string;
}

export function ProfileClient({ locale, mode = "admin" }: ProfileClientProps) {
  const isAr = locale === "ar";
  const isSuper = mode === "super-admin";
  const [config, updateConfig] = usePlatformConfig();
  const avatarUrl = isSuper ? config.superAdminAvatar : config.adminAvatar;

  const [activeTab, setActiveTab] = useState<
    "account" | "plan" | "system" | "errors"
  >("account");

  const [fullName, setFullName] = useState(
    isAr ? "سارة المنصور" : "Sarah Al-Mansoor"
  );
  const [jobTitle, setJobTitle] = useState(
    isAr ? "مديرة متجر نخبة العود" : "Workspace Owner • Nukhba Oud"
  );
  const [email, setEmail] = useState("sarah@nukhba.sa");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("55 842 9010");
  const [timezone, setTimezone] = useState("Asia/Riyadh");
  const [languagePref, setLanguagePref] = useState<string>(locale);
  const [signature, setSignature] = useState(
    isAr
      ? "مع تحيات فريق خدمة العملاء — متجر نخبة العود عبر Store Message"
      : "Best regards, Customer Care Team — Powered by Store Message"
  );

  // Security & Password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [soundNotifications, setSoundNotifications] = useState(true);
  const [savedBanner, setSavedBanner] = useState(false);
  const [passwordBanner, setPasswordBanner] = useState(false);

  // Plan & Renewal Request State
  const currentPlan = config.plans[1] ?? config.plans[0];
  const [reqType, setReqType] = useState<"renew" | "change">("renew");
  const [targetPlanId, setTargetPlanId] = useState<string>(currentPlan.id);
  const [reqCycle, setReqCycle] = useState<"monthly" | "annual">("annual");
  const [reqNotes, setReqNotes] = useState("");
  const [reqToast, setReqToast] = useState(false);
  const [planRequests, setPlanRequests] = useState<PlanRequestRow[]>([
    {
      id: "REQ-2026-14",
      type: "change",
      planId: "enterprise",
      planName: isAr ? "المؤسسات (Enterprise)" : "Enterprise Cloud",
      cycle: "annual",
      notes: isAr
        ? "زيادة سعة المحادثات قبل موسم العروض"
        : "Expanding conversation limit ahead of seasonal campaign",
      status: "pending",
      date: "2026-12-13",
    },
  ]);

  // Error Logs State
  const [copiedErr, setCopiedErr] = useState<string | null>(null);
  const errorLogs = [
    {
      id: "ERR-101",
      code: "ERR-WH-502",
      module: "Webhook Callback",
      message: isAr
        ? "تأخر استجابة رابط Webhook الخاص بمتجرك لأكثر من 2000ms أثناء إرسال حدث order.created"
        : "Your storefront webhook endpoint timed out (>2000ms) on order.created",
      severity: "critical" as const,
      time: "2026-12-12 18:38",
    },
    {
      id: "ERR-102",
      code: "ERR-META-131047",
      module: "Meta Cloud API",
      message: isAr
        ? "انتهاء نافذة الـ 24 ساعة لمحادثة العميل؛ يلزم إرسال قالب معتمد لإعادة الفتح"
        : "24-hour customer session window closed; send an approved template",
      severity: "warning" as const,
      time: "2026-12-13 09:12",
    },
    {
      id: "ERR-103",
      code: "ERR-TPL-400",
      module: "Template Dispatch",
      message: isAr
        ? "نقص متغير {{2}} أثناء محاولة إرسال القالب عبر API"
        : "Missing variable {{2}} in template payload dispatch",
      severity: "warning" as const,
      time: "2026-12-11 15:20",
    },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    appendSecurityAudit({
      category: "admin_edit",
      actorName: fullName,
      actorUserId: "USR-ADM-101",
      actorRole: "Owner",
      actionAr: "تعديل بيانات الحساب والملف الشخصي للأدمن",
      actionEn: "Updated admin account profile settings",
      target: "USR-ADM-101",
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    appendSecurityAudit({
      category: "password_change",
      actorName: fullName,
      actorUserId: "USR-ADM-101",
      actorRole: "Owner",
      actionAr: "تغيير كلمة المرور وتأمين الجلسات النشطة",
      actionEn: "Changed account password and secured active sessions",
      target: "USR-ADM-101",
    });
    setPasswordBanner(true);
    setTimeout(() => setPasswordBanner(false), 3000);
  };

  const handlePlanRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = config.plans.find((p) => p.id === targetPlanId) ?? currentPlan;
    const reqId = `REQ-2026-${Math.floor(15 + Math.random() * 80)}`;
    const newReq: PlanRequestRow = {
      id: reqId,
      type: reqType,
      planId: chosen.id,
      planName: isAr ? chosen.nameAr : chosen.nameEn,
      cycle: reqCycle,
      notes:
        reqNotes.trim() ||
        (reqType === "renew"
          ? isAr
            ? "طلب تجديد الباقة الحالية"
            : "Renew current subscription plan"
          : isAr
            ? "طلب تغيير الباقة"
            : "Plan change request"),
      status: "pending",
      date: "2026-12-13",
    };
    setPlanRequests([newReq, ...planRequests]);
    appendSecurityAudit({
      category: "plan_change",
      actorName: fullName,
      actorUserId: "USR-ADM-101",
      actorRole: "Owner",
      actionAr: `${reqType === "renew" ? "طلب تجديد" : "طلب تغيير"} الباقة إلى ${chosen.nameAr} (${reqCycle})`,
      actionEn: `Submitted plan ${reqType} request to ${chosen.nameEn} (${reqCycle})`,
      target: reqId,
    });
    setReqNotes("");
    setReqToast(true);
    setTimeout(() => setReqToast(false), 3500);
  };

  const copyErrJson = async (err: (typeof errorLogs)[number]) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(err, null, 2));
      setCopiedErr(err.id);
      setTimeout(() => setCopiedErr(null), 1800);
    } catch {
      // ignore
    }
  };

  const sarUnit = isAr ? "ر.س" : "SAR";

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
            <UserCheck className="h-3.5 w-3.5" />
            <span>{isAr ? "ملف المتجر والحساب" : "Merchant Workspace Profile"}</span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-950">
            {isAr
              ? "الملف الشخصي، الباقة والاستهلاك، وحالة النظام"
              : "Profile, Plan Usage & System Health"}
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs sm:flex sm:flex-wrap">
          {[
            { id: "account" as const, label: isAr ? "الحساب والأمان" : "Account" },
            {
              id: "plan" as const,
              label: isAr ? "الباقة والاستهلاك والتجديد" : "Plan & Renewal",
            },
            {
              id: "system" as const,
              label: isAr ? "حالة النظام (DB / RAM)" : "System Health",
            },
            { id: "errors" as const, label: isAr ? "سجل الأخطاء" : "Error Log" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                activeTab === t.id
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: ACCOUNT & SECURITY */}
      {activeTab === "account" && (
        <>
          {(savedBanner || passwordBanner) && (
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>
                {passwordBanner
                  ? isAr
                    ? "تم تحديث كلمة المرور وتأمين الجلسات بنجاح"
                    : "Password updated and active sessions secured"
                  : isAr
                    ? "تم حفظ بيانات الملف الشخصي والتفضيلات بنجاح"
                    : "Profile changes saved successfully"}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-4 text-center shadow-xs sm:p-6">
                <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 text-2xl font-extrabold text-white shadow-lg">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatarUrl} alt={fullName} className="h-full w-full object-cover" />
                  ) : (
                    "SA"
                  )}
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-slate-950">{fullName}</h2>
                <p className="mt-0.5 text-xs font-medium text-slate-500">{jobTitle}</p>
                <div className="mt-3 flex justify-center">
                  <StatusBadge tone="emerald" pulse>
                    {isAr ? "متصل الآن • متاح للرد" : "Active • Online"}
                  </StatusBadge>
                </div>

                <div className="mt-5 text-start">
                  <ImagePickerCard
                    label={isAr ? "صورة الملف الشخصي" : "Profile Avatar"}
                    value={avatarUrl}
                    onChange={(url) => updateConfig({ ...config, adminAvatar: url })}
                  />
                </div>
              </div>

              <div className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-950">
                  <BellRing className="h-4 w-4 text-emerald-600" />
                  <span>{isAr ? "تفضيلات الأمان والتنبيهات" : "Security & Alerts"}</span>
                </h3>
                <ToggleSwitch
                  checked={loginAlerts}
                  onChange={setLoginAlerts}
                  label={isAr ? "تنبيه عند تسجيل الدخول" : "New device sign-in alert"}
                />
                <ToggleSwitch
                  checked={soundNotifications}
                  onChange={setSoundNotifications}
                  label={isAr ? "أصوات الرسائل والتدقيق" : "Inbox & audit sound"}
                />
                <ToggleSwitch
                  checked={twoFactorEnabled}
                  onChange={setTwoFactorEnabled}
                  label={isAr ? "المصادقة الثنائية (2FA)" : "Two-Factor Auth (2FA)"}
                />
              </div>
            </div>

            <div className="min-w-0 space-y-6 lg:col-span-8">
              <form
                onSubmit={handleSaveProfile}
                className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="text-base font-extrabold text-slate-950">
                    {isAr ? "المعلومات الشخصية ومعلومات الحساب" : "Personal & Account Information"}
                  </h3>
                  <span className="font-mono text-xs text-slate-400">ID: USR-ADM-101</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <PrecisionInput
                    label={isAr ? "الاسم الكامل" : "Full Name"}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <PrecisionInput
                    label={isAr ? "المسمى الوظيفي" : "Job Title"}
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                  />
                  <PrecisionInput
                    type="email"
                    label={isAr ? "البريد الإلكتروني" : "Work Email"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <PhoneCodeInput
                    label={isAr ? "رقم الجوال" : "Mobile Phone"}
                    countryCode={countryCode}
                    onCountryCodeChange={setCountryCode}
                    value={phone}
                    onChange={setPhone}
                  />
                  <CustomSelect
                    label={isAr ? "المنطقة الزمنية" : "Timezone"}
                    value={timezone}
                    onChange={setTimezone}
                    leadingIcon={<Globe className="h-4 w-4" />}
                    options={[
                      { value: "Asia/Riyadh", label: "Asia/Riyadh (GMT+3)" },
                      { value: "Asia/Dubai", label: "Asia/Dubai (GMT+4)" },
                      { value: "Africa/Cairo", label: "Africa/Cairo (GMT+2)" },
                    ]}
                  />
                  <CustomSelect
                    label={isAr ? "لغة الواجهة" : "Interface Language"}
                    value={languagePref}
                    onChange={setLanguagePref}
                    options={[
                      { value: "ar", label: "العربية (Arabic)" },
                      { value: "en", label: "English" },
                    ]}
                  />
                </div>

                <PrecisionTextarea
                  rows={2}
                  label={isAr ? "التوقيع التلقائي في المحادثات" : "Agent Chat Signature"}
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-slate-950 px-6 py-3 text-xs font-bold text-white hover:bg-slate-800 sm:w-auto cursor-pointer"
                  >
                    {isAr ? "حفظ تعديلات الملف الشخصي" : "Save Profile Changes"}
                  </button>
                </div>
              </form>

              <form
                onSubmit={handlePasswordChange}
                className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
                    <KeyRound className="h-4 w-4 text-emerald-600" />
                    <span>{isAr ? "الأمان وتغيير كلمة المرور" : "Security & Change Password"}</span>
                  </h3>
                  <StatusBadge tone="emerald">
                    <ShieldCheck className="h-3 w-3" />
                    TLS 1.3
                  </StatusBadge>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <PrecisionInput
                    type="password"
                    label={isAr ? "الحالية" : "Current"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    leadingIcon={<Lock className="h-4 w-4" />}
                  />
                  <PrecisionInput
                    type="password"
                    label={isAr ? "الجديدة" : "New"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    leadingIcon={<Lock className="h-4 w-4" />}
                  />
                  <PrecisionInput
                    type="password"
                    label={isAr ? "التأكيد" : "Confirm"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    leadingIcon={<Lock className="h-4 w-4" />}
                  />
                </div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <CopyField
                      label={isAr ? "معرف الجهاز النشط" : "Active Device Fingerprint"}
                      value="Riyadh • Windows Chrome • 185.24.19.8"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full shrink-0 rounded-2xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white hover:bg-emerald-700 sm:w-auto cursor-pointer"
                  >
                    {isAr ? "تحديث كلمة المرور" : "Update Password"}
                  </button>
                </div>
              </form>

              <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6">
                <h3 className="text-sm font-extrabold text-slate-950">
                  {isAr ? "الجلسات المتصلة حالياً" : "Active Connected Sessions"}
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs">
                    <Laptop className="h-5 w-5 text-emerald-700" />
                    <div>
                      <div className="font-bold text-slate-950">Windows Workstation • Riyadh</div>
                      <div className="text-[11px] text-slate-500">Current Session</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                    <Smartphone className="h-5 w-5 text-slate-600" />
                    <div>
                      <div className="font-bold text-slate-950">iPhone 16 Pro • Safari</div>
                      <div className="text-[11px] text-slate-500">3h ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* TAB 2: PLAN DEFINITION, CONSUMPTION & RENEWAL / CHANGE REQUESTS */}
      {activeTab === "plan" && (
        <div className="space-y-6">
          {reqToast && (
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-950">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              <span>
                {isAr
                  ? "تم إرسال طلب الباقة إلى الإدارة العليا بنجاح وتسجيله في سجل المتابعة"
                  : "Plan request submitted to Super Admin and logged for review"}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Current Plan Definition & Consumption */}
            <div className="min-w-0 space-y-5 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <div className="text-xs font-bold text-emerald-700">
                    {isAr ? "تعريف الباقة الحالية" : "Active Subscription Definition"}
                  </div>
                  <h2 className="mt-1 text-xl font-extrabold text-slate-950">
                    {isAr ? currentPlan.nameAr : currentPlan.nameEn}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {isAr ? currentPlan.descAr : currentPlan.descEn}
                  </p>
                </div>
                <div className="text-end">
                  <div className="font-mono text-2xl font-extrabold text-slate-950">
                    {currentPlan.monthlySar.toLocaleString("en-US")} {sarUnit}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {isAr ? "تاريخ التجديد:" : "Renewal:"} 2027-01-01
                  </div>
                </div>
              </div>

              {/* Consumption Bars */}
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700">
                      {isAr ? "استهلاك المحادثات الشهرية" : "Monthly Conversations"}
                    </span>
                    <span className="font-mono text-slate-950">28,400 / 35,000 (81%)</span>
                  </div>
                  <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-[81%] rounded-full bg-emerald-600" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="text-[11px] text-slate-500">{isAr ? "الموظفون" : "Team Seats"}</div>
                    <div className="mt-1 font-mono text-lg font-extrabold text-slate-950">9 / 15</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="text-[11px] text-slate-500">{isAr ? "أرقام واتساب" : "WABA"}</div>
                    <div className="mt-1 font-mono text-lg font-extrabold text-slate-950">1 / 2</div>
                  </div>
                  <div className="col-span-2 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 sm:col-span-1">
                    <div className="text-[11px] text-slate-500">{isAr ? "الرصيد" : "Wallet"}</div>
                    <div className="mt-1 font-mono text-lg font-extrabold text-emerald-700">
                      3,975 {sarUnit}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-bold text-slate-700">
                  {isAr ? "مميزات الباقة المفعّلة:" : "Included Plan Features:"}
                </div>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {(isAr ? currentPlan.featuresAr : currentPlan.featuresEn).map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Submit Renewal or Change Request Form */}
            <form
              onSubmit={handlePlanRequestSubmit}
              className="min-w-0 space-y-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-5"
            >
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <CreditCard className="h-4 w-4 text-emerald-600" />
                <h2 className="text-base font-extrabold text-slate-950">
                  {isAr ? "طلب تجديد أو تغيير الباقة" : "Request Renewal or Plan Change"}
                </h2>
              </div>

              <CustomSelect
                label={isAr ? "نوع الطلب" : "Request Type"}
                value={reqType}
                onChange={(v) => setReqType(v as "renew" | "change")}
                options={[
                  { value: "renew", label: isAr ? "تجديد الباقة الحالية" : "Renew Current Plan" },
                  { value: "change", label: isAr ? "تغيير / ترقية الباقة" : "Change / Upgrade Plan" },
                ]}
              />

              <CustomSelect
                label={isAr ? "الباقة المطلوبة" : "Target Plan"}
                value={targetPlanId}
                onChange={setTargetPlanId}
                options={config.plans.map((p) => ({
                  value: p.id,
                  label: `${isAr ? p.nameAr : p.nameEn} (${p.annualSar} ${sarUnit}/${isAr ? "شهر" : "mo"})`,
                }))}
              />

              <CustomSelect
                label={isAr ? "دورة الفوترة" : "Billing Cycle"}
                value={reqCycle}
                onChange={(v) => setReqCycle(v as "monthly" | "annual")}
                options={[
                  { value: "annual", label: isAr ? "سنوي (خصم 20%)" : "Annual (Save 20%)" },
                  { value: "monthly", label: isAr ? "شهري" : "Monthly" },
                ]}
              />

              <PrecisionTextarea
                rows={3}
                label={isAr ? "ملاحظات للإدارة" : "Notes for Super Admin"}
                placeholder={
                  isAr
                    ? "اذكر أي متطلبات إضافية مثل زيادة أرقام WABA..."
                    : "Specify extra WABA numbers or quota needs..."
                }
                value={reqNotes}
                onChange={(e) => setReqNotes(e.target.value)}
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span>{isAr ? "إرسال طلب التجديد / التعديل" : "Submit Plan Request"}</span>
              </button>
            </form>
          </div>

          {/* Submitted Plan Requests History */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6">
            <h3 className="text-base font-extrabold text-slate-950">
              {isAr ? "سجل طلبات الباقة" : "Plan Requests History"}
            </h3>
            <div className="mt-4 space-y-2.5">
              {planRequests.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-extrabold text-slate-950">{r.id}</span>
                      <span className="font-bold text-emerald-800">{r.planName}</span>
                      <span className="font-mono text-[11px] text-slate-500">({r.cycle})</span>
                    </div>
                    <p className="mt-1 text-slate-600">{r.notes}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-400">{r.date}</span>
                    <StatusBadge tone={r.status === "approved" ? "emerald" : "amber"}>
                      {r.status === "approved"
                        ? isAr ? "معتمد" : "Approved"
                        : isAr ? "قيد المراجعة" : "Pending"}
                    </StatusBadge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SYSTEM HEALTH */}
      {activeTab === "system" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{isAr ? "قاعدة البيانات" : "Database Status"}</span>
              <Database className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold text-slate-950">14 ms</div>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <StatusBadge tone="emerald" pulse>Connected</StatusBadge>
              <span className="font-mono text-slate-500">ME-CENTRAL</span>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{isAr ? "استهلاك الرام (RAM)" : "Memory / RAM"}</span>
              <HardDrive className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold text-slate-950">4.1 / 8 GB</div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[51%] rounded-full bg-emerald-600" />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{isAr ? "المعالج والنظام" : "CPU & System"}</span>
              <Cpu className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold text-slate-950">18%</div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[18%] rounded-full bg-emerald-600" />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{isAr ? "بوابة Meta Cloud" : "Meta Cloud Gateway"}</span>
              <Activity className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold text-emerald-700">99.94%</div>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <StatusBadge tone="emerald">v21.0 Live</StatusBadge>
              <span className="font-mono text-slate-500">34ms</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ERROR LOG WITH DIRECT REPORT TO SUPPORT */}
      {activeTab === "errors" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs font-semibold text-amber-950">
            <span>
              {isAr
                ? "أي خطأ تقني يظهر في حسابك يُسجّل هنا؛ اضغط «إبلاغ الدعم» لإرفاق رمز الخطأ تلقائياً في تذكرة الدعم."
                : "Every error in your workspace is logged here; click Report to Support to attach it directly."}
            </span>
            <Link
              href={`/${locale}/support`}
              className="rounded-xl bg-slate-950 px-3.5 py-2 text-[11px] font-bold text-white"
            >
              {isAr ? "صفحة الدعم الفني" : "Open Support"}
            </Link>
          </div>

          <div className="space-y-3">
            {errorLogs.map((er) => (
              <div
                key={er.id}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-rose-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-rose-900">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {er.code}
                    </span>
                    <StatusBadge tone={er.severity === "critical" ? "rose" : "amber"}>
                      {er.module}
                    </StatusBadge>
                  </div>
                  <p className="text-xs text-slate-700">{er.message}</p>
                  <div className="font-mono text-[11px] text-slate-400">{er.time}</div>
                </div>

                <div className="flex flex-wrap shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyErrJson(er)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {copiedErr === er.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{isAr ? "نسخ" : "Copy"}</span>
                  </button>
                  <Link
                    href={`/${locale}/support?errorCode=${encodeURIComponent(er.code)}&title=${encodeURIComponent(`${er.code} — ${er.module}`)}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <LifeBuoy className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{isAr ? "إبلاغ الدعم مباشرة" : "Report to Support"}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
