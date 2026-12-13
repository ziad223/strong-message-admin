import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { BillingClient } from "@/components/admin/billing-client";

export default async function AdminBillingPage({
  params,
}: PageProps<"/[locale]/billing">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <BillingClient locale={locale} />;
}
