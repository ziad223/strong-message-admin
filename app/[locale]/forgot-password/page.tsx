import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { AdminForgotPasswordClient } from "@/components/admin/auth-client";

export default async function AdminForgotPasswordPage({
  params,
}: PageProps<"/[locale]/forgot-password">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AdminForgotPasswordClient locale={locale} />;
}
