"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import {
  PhoneCodeInput,
  PrecisionInput,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import { getWebsiteUrl } from "@/lib/app-urls";

export function AdminLoginClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const router = useRouter();
  const [authMode, setAuthMode] = useState<"password" | "otp">("password");
  const [email, setEmail] = useState("sarah@nukhba.sa");
  const [password, setPassword] = useState("••••••••••••");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("55 842 9010");
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/${locale}`);
  };

  return (
    <div className="min-h-screen bg-[#f4f7f5] bg-grid-emerald flex flex-col justify-between p-4 sm:p-6">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 py-2">
        <BrandLogo locale={locale} />
        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={isAr ? "English" : "العربية"} />
          <a
            href={getWebsiteUrl(locale)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 sm:px-3.5"
          >
            {isAr ? "الموقع الرئيسي" : "Public Website"}
          </a>
        </div>
      </header>

      <main className="mx-auto my-4 grid w-full max-w-5xl items-center gap-8 rounded-[28px] border border-slate-200/90 bg-white/95 p-4 shadow-2xl shadow-emerald-950/10 backdrop-blur-xl sm:my-8 sm:rounded-[36px] sm:p-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
            <ShieldCheck className="h-3.5 w-3.5" />
            {isAr ? "دخول لوحة التاجر (Admin Portal)" : "Merchant Admin Workspace"}
          </span>

          <h1 className="mt-4 text-2xl font-extrabold text-slate-950 sm:text-3xl">
            {isAr ? "تسجيل الدخول إلى متجرك" : "Sign In to Your Store"}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {isAr
              ? "أدر المحادثات، حملات البث، فريق العمل، ومحفظة Meta الرسمية."
              : "Manage shared inbox, campaigns, workspace team, and Meta wallet."}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setAuthMode("password")}
              className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                authMode === "password" ? "bg-white text-slate-950 shadow-xs" : "text-slate-600"
              }`}
            >
              {isAr ? "البريد وكلمة المرور" : "Email & Password"}
            </button>
            <button
              type="button"
              onClick={() => setAuthMode("otp")}
              className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                authMode === "otp" ? "bg-white text-slate-950 shadow-xs" : "text-slate-600"
              }`}
            >
              {isAr ? "دخول برمز واتساب OTP" : "WhatsApp OTP"}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {authMode === "password" ? (
              <>
                <PrecisionInput
                  type="email"
                  label={isAr ? "البريد الإلكتروني" : "Work Email"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leadingIcon={<Mail className="h-4 w-4" />}
                />
                <PrecisionInput
                  type="password"
                  label={isAr ? "كلمة المرور" : "Password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  leadingIcon={<Lock className="h-4 w-4" />}
                />
              </>
            ) : (
              <PhoneCodeInput
                label={isAr ? "رقم الواتساب المسجل" : "Registered WhatsApp Phone"}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={phone}
                onChange={setPhone}
              />
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-3">
              <ToggleSwitch
                checked={remember}
                onChange={setRemember}
                label={isAr ? "تذكرني على هذا الجهاز" : "Keep signed in"}
              />
              <Link
                href={`/${locale}/forgot-password`}
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                {isAr ? "هل نسيت كلمة المرور؟" : "Forgot password?"}
              </Link>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white shadow-xl hover:bg-slate-800 cursor-pointer"
            >
              <KeyRound className="h-4 w-4 text-emerald-400" />
              <span>{isAr ? "دخول إلى لوحة التاجر" : "Enter Merchant Dashboard"}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </form>
        </div>

        <div className="hidden rounded-3xl bg-[#071713] p-8 text-white lg:col-span-6 lg:block">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
            <Sparkles className="h-3.5 w-3.5" />
            Store Message Workspace
          </span>
          <h2 className="mt-4 text-2xl font-extrabold leading-snug">
            {isAr
              ? "حساب آمن بالكامل لمتجرك ورسائل عملائك"
              : "Isolated & Secure Workspace for Your Storefront"}
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            {isAr
              ? "تواصل مع عملائك، راقب الاستهلاك، وتابع التذاكر وسجل التدقيق الأمني في بيئة محمية بالكامل."
              : "Track usage, manage team seats, open support tickets, and audit wallet transactions securely."}
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="font-mono text-2xl font-extrabold text-emerald-400">99.4%</div>
              <div className="mt-1 text-[11px] text-slate-300">
                {isAr ? "نسبة التسليم" : "Delivery Rate"}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="font-mono text-2xl font-extrabold text-amber-300">TLS 1.3</div>
              <div className="mt-1 text-[11px] text-slate-300">
                {isAr ? "تشفير البيانات" : "Encryption"}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-slate-400">
        © 2026 Store Message • Merchant Admin Workspace
      </footer>
    </div>
  );
}

export function AdminForgotPasswordClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const [step, setStep] = useState<"request" | "verify" | "done">("request");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div className="min-h-screen bg-[#f4f7f5] bg-grid-emerald flex flex-col justify-between p-4 sm:p-6">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 py-2">
        <BrandLogo locale={locale} />
        <LanguageSwitcher locale={locale} label={isAr ? "English" : "العربية"} />
      </header>

      <main className="mx-auto my-4 w-full max-w-md rounded-[28px] border border-slate-200/90 bg-white/95 p-4 shadow-2xl sm:my-8 sm:rounded-[32px] sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
          <ShieldCheck className="h-3.5 w-3.5" />
          {isAr ? "استعادة كلمة مرور الأدمن" : "Admin Password Recovery"}
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-950">
          {isAr ? "هل نسيت كلمة المرور؟" : "Forgot Password?"}
        </h1>
        <p className="mt-1.5 text-xs text-slate-500">
          {isAr
            ? "أدخل بريدك الإلكتروني أو رقم واتساب الحساب لاستلام رمز استعادة كلمة المرور."
            : "Enter your work email or WhatsApp phone to receive a password reset code."}
        </p>

        {step === "request" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("verify");
            }}
            className="mt-6 space-y-4"
          >
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setChannel("email")}
                className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                  channel === "email" ? "bg-white text-slate-950 shadow-xs" : "text-slate-600"
                }`}
              >
                {isAr ? "البريد الإلكتروني" : "Email"}
              </button>
              <button
                type="button"
                onClick={() => setChannel("whatsapp")}
                className={`rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                  channel === "whatsapp" ? "bg-white text-slate-950 shadow-xs" : "text-slate-600"
                }`}
              >
                {isAr ? "واتساب OTP" : "WhatsApp OTP"}
              </button>
            </div>

            {channel === "email" ? (
              <PrecisionInput
                required
                type="email"
                label={isAr ? "البريد الإلكتروني" : "Email"}
                placeholder="sarah@nukhba.sa"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leadingIcon={<Mail className="h-4 w-4" />}
              />
            ) : (
              <PhoneCodeInput
                label={isAr ? "رقم الواتساب" : "WhatsApp Number"}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={phone}
                onChange={setPhone}
              />
            )}

            <button
              type="submit"
              className="w-full rounded-2xl bg-slate-950 py-3.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              {isAr ? "إرسال رمز التحقق" : "Send Verification Code"}
            </button>
          </form>
        )}

        {step === "verify" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("done");
            }}
            className="mt-6 space-y-4"
          >
            <PrecisionInput
              required
              mono
              label={isAr ? "رمز التحقق (6 أرقام)" : "Verification Code"}
              placeholder="849201"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <PrecisionInput
              required
              type="password"
              label={isAr ? "كلمة المرور الجديدة" : "New Password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              leadingIcon={<Lock className="h-4 w-4" />}
            />
            <PrecisionInput
              required
              type="password"
              label={isAr ? "تأكيد كلمة المرور" : "Confirm Password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              leadingIcon={<Lock className="h-4 w-4" />}
            />
            <button
              type="submit"
              className="w-full rounded-2xl bg-emerald-600 py-3.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              {isAr ? "حفظ كلمة المرور الجديدة" : "Save New Password"}
            </button>
          </form>
        )}

        {step === "done" && (
          <div className="mt-6 space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <div className="text-sm font-extrabold text-emerald-950">
              {isAr ? "تمت إعادة تعيين كلمة المرور بنجاح" : "Password Reset Complete"}
            </div>
            <Link
              href={`/${locale}/login`}
              className="inline-flex w-full items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-xs font-bold text-white"
            >
              {isAr ? "تسجيل الدخول الآن" : "Sign In Now"}
            </Link>
          </div>
        )}

        <div className="mt-5 text-center">
          <Link
            href={`/${locale}/login`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{isAr ? "العودة لتسجيل الدخول" : "Back to Sign In"}</span>
          </Link>
        </div>
      </main>

      <footer className="text-center text-xs text-slate-400">
        © 2026 Store Message • Merchant Admin Workspace
      </footer>
    </div>
  );
}
