import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { CampaignsClient } from "@/components/admin/campaigns-client";

export default async function AdminCampaignsPage({
  params,
}: PageProps<"/[locale]/campaigns">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <CampaignsClient locale={locale} dict={dict} />;
}
