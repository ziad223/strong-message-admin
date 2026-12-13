import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { AdminUsersClient } from "@/components/admin/users-client";

export default async function AdminUsersPage({
  params,
}: PageProps<"/[locale]/users">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AdminUsersClient locale={locale} />;
}
