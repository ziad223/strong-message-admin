import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { InboxClient } from "@/components/admin/inbox-client";

export default async function AdminInboxPage({
  params,
}: PageProps<"/[locale]/inbox">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <InboxClient locale={locale} dict={dict} />;
}
