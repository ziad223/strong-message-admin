import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { AdminAuditClient } from "@/components/admin/audit-client";

export default async function AdminAuditPage({
  params,
}: PageProps<"/[locale]/audit">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AdminAuditClient locale={locale} />;
}
