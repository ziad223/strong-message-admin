import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { AdminCreateUserClient } from "@/components/admin/users-client";

export default async function AdminCreateUserPage({
  params,
}: PageProps<"/[locale]/users/new">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AdminCreateUserClient locale={locale} />;
}
