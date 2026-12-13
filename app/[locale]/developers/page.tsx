import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { DevelopersClient } from "@/components/admin/developers-client";

export default async function AdminDevelopersPage({
  params,
}: PageProps<"/[locale]/developers">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <DevelopersClient locale={locale} dict={dict} />;
}
