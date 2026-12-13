import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { FlowsClient } from "@/components/admin/flows-client";

export default async function AdminFlowsPage({
  params,
}: PageProps<"/[locale]/flows">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <FlowsClient locale={locale} dict={dict} />;
}
