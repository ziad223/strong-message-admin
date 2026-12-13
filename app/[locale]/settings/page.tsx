import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { SettingsClient } from "@/components/admin/settings-client";

export default async function AdminSettingsPage({
  params,
}: PageProps<"/[locale]/settings">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <SettingsClient locale={locale} dict={dict} />;
}
