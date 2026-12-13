import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { AdminLoginClient } from "@/components/admin/auth-client";

export default async function AdminLoginPage({
  params,
}: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AdminLoginClient locale={locale} />;
}
