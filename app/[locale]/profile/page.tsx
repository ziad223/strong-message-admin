import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { ProfileClient } from "@/components/admin/profile-client";

export default async function AdminProfilePage({
  params,
}: PageProps<"/[locale]/profile">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ProfileClient locale={locale} mode="admin" />;
}
