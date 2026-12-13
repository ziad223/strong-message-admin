"use client";

import { useState } from "react";
import { BadgeCheck, CheckCircle2, Globe, MapPin, Plus, ShieldCheck, Store, Users, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  PrecisionInput,
  PrecisionTextarea,
  StatusBadge,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import { ImagePickerCard } from "@/components/ui/image-picker";
import { usePlatformConfig } from "@/lib/platform-config";
import { appendSecurityAudit } from "@/lib/audit-store";

export function SettingsClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const [config, updateConfig] = usePlatformConfig();

  const [businessName, setBusinessName] = useState(
    isAr ? "متجر نخبة العود" : "Nukhba Oud Store"
  );
  const [category, setCategory] = useState("retail");
  const [websiteUrl, setWebsiteUrl] = useState("https://nukhba-oud.sa");
  const [address, setAddress] = useState(
    isAr ? "طريق الملك فهد، الرياض" : "King Fahd Rd, Riyadh"
  );
  const [workHours, setWorkHours] = useState("09:00 AM - 11:00 PM");
  const [desc, setDesc] = useState(
    isAr
      ? "متجر العود والعطور الفاخرة • خدمة عملاء رسمية عبر Store Message"
      : "Luxury fragrances & oud • Official customer care powered by Store Message"
  );
  const [awayEnabled, setAwayEnabled] = useState(true);
  const [awayMsg, setAwayMsg] = useState(
    isAr
      ? "شكراً لتواصلك معنا! فريقنا خارج أوقات الدوام حالياً وسنرد عليك الساعة 9 صباحاً."
      : "Thanks for reaching out! Our team is offline right now and will reply at 9:00 AM."
  );
  const [saved, setSaved] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("agent");

  const [team, setTeam] = useState([
    { id: "tm-1", name: isAr ? "سارة المنصور" : "Sarah Al-Mansoor", email: "sarah@nukhba.sa", role: "owner" },
    { id: "tm-2", name: isAr ? "عمر الحربي" : "Omar Al-Harbi", email: "omar@nukhba.sa", role: "supervisor" },
    { id: "tm-3", name: isAr ? "لمى الزهراني" : "Lama Al-Zahrani", email: "lama@nukhba.sa", role: "agent" },
  ]);

  const roleLabels: Record<string, string> = {
    owner: isAr ? "مالك الحساب" : "Owner",
    supervisor: isAr ? "مشرف مبيعات" : "Supervisor",
    agent: isAr ? "موظف خدمة عملاء" : "Support Agent",
  };

  const categoryOptions = [
    { value: "retail", label: isAr ? "التجارة والتجزئة" : "Shopping & Retail" },
    { value: "beauty", label: isAr ? "العطور والتجميل" : "Beauty & Fragrances" },
    { value: "services", label: isAr ? "الخدمات الاحترافية" : "Professional Services" },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    appendSecurityAudit({
      category: "admin_edit",
      actorName: isAr ? "سارة المنصور" : "Sarah Al-Mansoor",
      actorUserId: "USR-ADM-101",
      actorRole: "Owner",
      actionAr: "تعديل إعدادات المتجر والقناة وساعات العمل",
      actionEn: "Modified merchant admin settings and channel configuration",
      target: "Workspace Settings",
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2600);
  };

  return (
    <div className="mx-auto w-full max-w-4xl min-w-0 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-950">
          {dict.admin.settings.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500">{dict.admin.settings.subtitle}</p>
      </div>

      {/* Embedded Signup Status Card */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50/50 p-4 sm:flex-row sm:items-center sm:p-6">
        <div className="flex min-w-0 items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-emerald-600 text-white shadow-md">
            {config.storeLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={config.storeLogo} alt={businessName} className="h-full w-full object-cover" />
            ) : (
              <BadgeCheck className="h-6 w-6" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-extrabold text-slate-950">
                {dict.admin.settings.embeddedSignupTitle}
              </h2>
              <StatusBadge tone="emerald" pulse>
                {dict.admin.settings.verifiedBadge}
              </StatusBadge>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {dict.admin.settings.embeddedSignupDesc}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <div dir="ltr" className="font-mono text-xs font-bold text-emerald-800">
            {dict.admin.wabaNumber}
          </div>
          <button
            type="button"
            onClick={() => setEmbedOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-[11px] font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{isAr ? "ربط رقم إضافي (Embedded Signup)" : "Connect Number (Meta Signup)"}</span>
          </button>
        </div>
      </div>

      {/* Profile Form */}
      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6"
      >
        <h2 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-base font-extrabold text-slate-950">
          <Store className="h-4 w-4 text-emerald-600" />
          <span>{dict.admin.settings.profileTitle}</span>
        </h2>

        <ImagePickerCard
          circular
          label={isAr ? "شعار المتجر / صورة ملف واتساب الرسمي" : "Store Logo / WABA Avatar"}
          value={config.storeLogo}
          defaultValue=""
          uploadLabel={isAr ? "تغيير الصورة" : "Change Photo"}
          resetLabel={isAr ? "افتراضي" : "Default"}
          onChange={(url) => updateConfig({ ...config, storeLogo: url })}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <PrecisionInput
            label={dict.admin.settings.businessName}
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />
          <CustomSelect
            label={dict.admin.settings.businessCategory}
            value={category}
            onChange={setCategory}
            options={categoryOptions}
          />
          <PrecisionInput
            label={isAr ? "رابط المتجر الإلكتروني" : "Store Website URL"}
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            leadingIcon={<Globe className="h-4 w-4" />}
            mono
          />
          <PrecisionInput
            label={isAr ? "العنوان" : "Business Address"}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            leadingIcon={<MapPin className="h-4 w-4" />}
          />
        </div>

        <PrecisionInput
          label={isAr ? "ساعات العمل الرسمية" : "Official Business Hours"}
          value={workHours}
          onChange={(e) => setWorkHours(e.target.value)}
        />

        <PrecisionTextarea
          rows={3}
          maxChars={256}
          label={dict.admin.settings.businessDesc}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
          <ToggleSwitch
            checked={awayEnabled}
            onChange={setAwayEnabled}
            label={dict.admin.settings.awayMode}
          />
          {awayEnabled && (
            <PrecisionTextarea
              rows={2}
              label={dict.admin.settings.awayMessage}
              value={awayMsg}
              onChange={(e) => setAwayMsg(e.target.value)}
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              {isAr ? "تم حفظ إعدادات القناة" : "Channel settings saved"}
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="rounded-2xl bg-slate-950 px-6 py-3 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
          >
            {dict.common.actions.saveChanges}
          </button>
        </div>
      </form>

      {/* Team Members & Roles */}
      <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
            <Users className="h-4 w-4 text-emerald-600" />
            <span>{isAr ? "فريق العمل والصلاحيات" : "Team Members & Roles"}</span>
          </h2>
          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{isAr ? "دعوة موظف" : "Invite Member"}</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {team.map((member) => (
            <div
              key={member.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-xs"
            >
              <div>
                <div className="font-bold text-slate-950">{member.name}</div>
                <div className="font-mono text-[11px] text-slate-500">{member.email}</div>
              </div>
              <StatusBadge tone={member.role === "owner" ? "emerald" : "sky"}>
                {roleLabels[member.role]}
              </StatusBadge>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Member Modal */}
      {inviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-extrabold text-slate-950">
                {isAr ? "إضافة موظف إلى الصندوق الموحد" : "Invite Team Agent"}
              </h3>
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setTeam([
                  ...team,
                  {
                    id: `tm-${Date.now()}`,
                    name: inviteName || (isAr ? "موظف جديد" : "New Agent"),
                    email: inviteEmail || "agent@nukhba.sa",
                    role: inviteRole,
                  },
                ]);
                setInviteName("");
                setInviteEmail("");
                setInviteOpen(false);
              }}
              className="mt-5 space-y-4"
            >
              <PrecisionInput
                label={isAr ? "اسم الموظف" : "Agent Name"}
                value={inviteName}
                onChange={(e) => setInviteName(e.target.value)}
              />
              <PrecisionInput
                type="email"
                label={isAr ? "البريد الإلكتروني" : "Work Email"}
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
              />
              <CustomSelect
                label={isAr ? "الصلاحية" : "Workspace Role"}
                value={inviteRole}
                onChange={setInviteRole}
                options={[
                  { value: "agent", label: roleLabels.agent },
                  { value: "supervisor", label: roleLabels.supervisor },
                  { value: "owner", label: roleLabels.owner },
                ]}
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setInviteOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {dict.common.actions.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {isAr ? "إرسال الدعوة" : "Send Invite"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Meta Embedded Signup Wizard Modal */}
      {embedOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-extrabold text-slate-950">
                {isAr ? "معالج الربط الرسمي مع Meta Business" : "Meta Embedded Signup Wizard"}
              </h3>
              <button
                type="button"
                onClick={() => setEmbedOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-3 text-xs">
              {[
                {
                  step: "01",
                  title: isAr ? "تسجيل الدخول بحساب Meta Business Portfolio" : "Authorize Meta Business Portfolio",
                  done: true,
                },
                {
                  step: "02",
                  title: isAr ? "اختيار رقم الواتساب والتحقق عبر SMS / اتصال" : "Select WhatsApp Number & Verify OTP",
                  done: true,
                },
                {
                  step: "03",
                  title: isAr ? "تفعيل بوابة Cloud API والمزامنة الفورية" : "Provision Cloud API & Webhook Tunnel",
                  done: true,
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-extrabold text-emerald-700">
                      {s.step}
                    </span>
                    <span className="font-bold text-slate-900">{s.title}</span>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setEmbedOpen(false)}
                className="rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                {dict.common.actions.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
