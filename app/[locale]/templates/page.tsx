import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { TemplatesClient } from "@/components/admin/templates-client";

export default async function AdminTemplatesPage({
  params,
}: PageProps<"/[locale]/templates">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <TemplatesClient locale={locale} dict={dict} />;
}
