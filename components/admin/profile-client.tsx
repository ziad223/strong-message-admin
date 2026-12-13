"use client";

import { useState } from "react";
import {
  BellRing,
  CheckCircle2,
  Globe,
  KeyRound,
  Laptop,
  Lock,
  ShieldCheck,
  Smartphone,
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

interface ProfileClientProps {
  locale: Locale;
  mode?: "admin" | "super-admin";
}

export function ProfileClient({ locale, mode = "admin" }: ProfileClientProps) {
  const isAr = locale === "ar";
  const isSuper = mode === "super-admin";
  const [config, updateConfig] = usePlatformConfig();
  const avatarUrl = isSuper ? config.superAdminAvatar : config.adminAvatar;

  const [fullName, setFullName] = useState(
    isSuper
      ? isAr
        ? "طارق المنصور"
        : "Tariq Al-Mansoor"
      : isAr
        ? "سارة المنصور"
        : "Sarah Al-Mansoor"
  );
  const [jobTitle, setJobTitle] = useState(
    isSuper
      ? isAr
        ? "مدير المنصة الأعلى (Root)"
        : "Chief Platform Operator"
      : isAr
        ? "مديرة متجر نخبة العود"
        : "Workspace Owner • Nukhba Oud"
  );
  const [email, setEmail] = useState(
    isSuper ? "root@storemessage.net" : "sarah@nukhba.sa"
  );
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
  const [twoFactor, setTwoFactor] = useState(true);

  // Notification Preferences
  const [notifyInbox, setNotifyInbox] = useState(true);
  const [notifyCampaigns, setNotifyCampaigns] = useState(true);
  const [notifyWebhooks, setNotifyWebhooks] = useState(true);
  const [notifyDigest, setNotifyDigest] = useState(false);

  const [sessions, setSessions] = useState([
    {
      id: "s1",
      device: "MacBook Pro 16 • Chrome 131",
      location: isAr ? "الرياض، السعودية • الجلسة الحالية" : "Riyadh, SA • Current Session",
      ip: "185.24.19.8",
      current: true,
    },
    {
      id: "s2",
      device: "iPhone 16 Pro • Safari Mobile",
      location: isAr ? "جدة، السعودية • نشط منذ ساعتين" : "Jeddah, SA • Active 2h ago",
      ip: "185.24.19.44",
      current: false,
    },
  ]);

  const [savedToast, setSavedToast] = useState(false);

  const timezoneOptions = [
    { value: "Asia/Riyadh", label: "Asia/Riyadh (GMT+3)", badge: "KSA" },
    { value: "Asia/Dubai", label: "Asia/Dubai (GMT+4)", badge: "UAE" },
    { value: "Africa/Cairo", label: "Africa/Cairo (GMT+2)", badge: "EG" },
    { value: "Europe/London", label: "Europe/London (GMT+0)", badge: "UK" },
  ];

  const langOptions = [
    { value: "ar", label: "العربية (RTL)", badge: "AR" },
    { value: "en", label: "English (LTR)", badge: "EN" },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setCurrentPassword("");
    setNewPassword("");
    setTimeout(() => setSavedToast(false), 3000);
  };

  const revokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Top Identity Banner */}
      <div className="relative overflow-hidden rounded-[28px] border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="pointer-events-none absolute -top-16 end-0 h-48 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div
              className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-3xl text-lg font-extrabold shadow-lg ${
                isSuper
                  ? "bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-700 text-amber-300"
                  : "bg-gradient-to-br from-emerald-500 to-teal-700 text-white"
              }`}
            >
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatarUrl} alt={fullName} className="h-full w-full object-cover" />
              ) : isSuper ? (
                "ROOT"
              ) : (
                "SA"
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
                  {fullName}
                </h1>
                <StatusBadge tone="emerald" pulse>
                  {isSuper
                    ? isAr
                      ? "صلاحية عليا • موثق"
                      : "Root Verified"
                    : isAr
                      ? "حساب موثق"
                      : "Verified Account"}
                </StatusBadge>
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-500">{jobTitle}</p>
              <div className="mt-1 font-mono text-xs text-emerald-700">{email}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                {isAr ? "حماية 2FA" : "2FA Status"}
              </div>
              <div className="mt-0.5 font-bold text-emerald-700">
                {twoFactor ? (isAr ? "مفعّلة" : "Enabled") : isAr ? "معطّلة" : "Off"}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                {isAr ? "آخر دخول" : "Last Login"}
              </div>
              <div className="mt-0.5 font-mono font-bold text-slate-800">
                185.24.19.8
              </div>
            </div>
          </div>
        </div>
      </div>

      {savedToast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900 shadow-xs">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>
            {isAr
              ? "تم حفظ بيانات الملف الشخصي وإعدادات الأمان بنجاح"
              : "Profile details and security preferences saved"}
          </span>
        </div>
      )}

      <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-12">
        {/* Left 7 cols: Personal Info & Security */}
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-base font-extrabold text-slate-950">
              <UserCheck className="h-4 w-4 text-emerald-600" />
              <span>{isAr ? "البيانات الشخصية والصورة" : "Personal Details & Photo"}</span>
            </h2>

            <ImagePickerCard
              circular
              label={isAr ? "صورة الملف الشخصي" : "Profile Avatar"}
              value={avatarUrl}
              defaultValue=""
              uploadLabel={isAr ? "رفع صورة" : "Upload Photo"}
              resetLabel={isAr ? "حذف" : "Remove"}
              onChange={(url) =>
                updateConfig({
                  ...config,
                  ...(isSuper ? { superAdminAvatar: url } : { adminAvatar: url }),
                })
              }
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <PrecisionInput
                label={isAr ? "الاسم الكامل" : "Full Name"}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <PrecisionInput
                label={isAr ? "المسمى الوظيفي" : "Role / Title"}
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
                label={isAr ? "رقم الجوال للاسترداد" : "Recovery Phone"}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={phone}
                onChange={setPhone}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <CustomSelect
                label={isAr ? "المنطقة الزمنية" : "Timezone"}
                value={timezone}
                onChange={setTimezone}
                options={timezoneOptions}
                searchable
                leadingIcon={<Globe className="h-4 w-4" />}
              />
              <CustomSelect
                label={isAr ? "اللغة المفضلة" : "Preferred Language"}
                value={languagePref}
                onChange={setLanguagePref}
                options={langOptions}
              />
            </div>

            <PrecisionTextarea
              rows={2}
              maxChars={160}
              label={isAr ? "توقيع الردود التلقائي" : "Agent Reply Signature"}
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
            />
          </div>

          {/* Password & 2FA */}
          <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-base font-extrabold text-slate-950">
              <Lock className="h-4 w-4 text-emerald-600" />
              <span>{isAr ? "كلمة المرور والمصادقة الثنائية" : "Password & 2FA Security"}</span>
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <PrecisionInput
                type="password"
                label={isAr ? "كلمة المرور الحالية" : "Current Password"}
                placeholder="••••••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              <PrecisionInput
                type="password"
                label={isAr ? "كلمة المرور الجديدة" : "New Password"}
                placeholder="••••••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <ToggleSwitch
                checked={twoFactor}
                onChange={setTwoFactor}
                label={
                  isAr
                    ? "تفعيل المصادقة الثنائية (2FA Authenticator)"
                    : "Enable Two-Factor Authentication (TOTP)"
                }
                description={
                  isAr
                    ? "حماية إضافية عند تسجيل الدخول أو تدوير مفاتيح WhatsApp API"
                    : "Adds a verification code check on login and API secret rotation"
                }
              />
            </div>

            <CopyField
              secret
              label={isAr ? "رمز الاسترداد الاحتياطي (Backup Key)" : "2FA Recovery Backup Key"}
              value="SM-REC-8841-920A-441F"
              copyLabel={isAr ? "نسخ" : "Copy"}
              copiedLabel={isAr ? "تم النسخ" : "Copied"}
            />
          </div>
        </div>

        {/* Right 5 cols: Notifications & Active Sessions */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-base font-extrabold text-slate-950">
              <BellRing className="h-4 w-4 text-emerald-600" />
              <span>{isAr ? "تفضيلات الإشعارات" : "Notification Preferences"}</span>
            </h2>

            <div className="space-y-3.5">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5">
                <ToggleSwitch
                  checked={notifyInbox}
                  onChange={setNotifyInbox}
                  label={isAr ? "تنبيهات المحادثات الجديدة" : "New Inbox Message Alerts"}
                />
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5">
                <ToggleSwitch
                  checked={notifyCampaigns}
                  onChange={setNotifyCampaigns}
                  label={isAr ? "تقارير انتهاء الحملات" : "Campaign Completion Reports"}
                />
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5">
                <ToggleSwitch
                  checked={notifyWebhooks}
                  onChange={setNotifyWebhooks}
                  label={isAr ? "تنبيهات أخطاء Webhooks" : "Webhook Failure Alerts"}
                />
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5">
                <ToggleSwitch
                  checked={notifyDigest}
                  onChange={setNotifyDigest}
                  label={isAr ? "ملخص الأداء اليومي بالبريد" : "Daily Performance Digest"}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-base font-extrabold text-slate-950">
              <KeyRound className="h-4 w-4 text-emerald-600" />
              <span>{isAr ? "الجلسات النشطة" : "Active Sessions"}</span>
            </h2>

            <div className="space-y-3">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 ring-1 ring-slate-200">
                      {s.current ? (
                        <Laptop className="h-4 w-4" />
                      ) : (
                        <Smartphone className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">{s.device}</div>
                      <div className="text-[11px] text-slate-500">{s.location}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                        IP: {s.ip}
                      </div>
                    </div>
                  </div>
                  {s.current ? (
                    <StatusBadge tone="emerald">
                      {isAr ? "نشط" : "Active"}
                    </StatusBadge>
                  ) : (
                    <button
                      type="button"
                      onClick={() => revokeSession(s.id)}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[10px] font-bold text-rose-600 hover:bg-rose-100 cursor-pointer"
                    >
                      {isAr ? "إنهاء" : "Revoke"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:brightness-110 cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{isAr ? "حفظ تغييرات الحساب" : "Save Account Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
