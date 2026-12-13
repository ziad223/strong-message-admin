import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { ContactsClient } from "@/components/admin/contacts-client";

export default async function AdminContactsPage({
  params,
}: PageProps<"/[locale]/contacts">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ContactsClient locale={locale} />;
}
