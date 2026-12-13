import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { NotificationsCenter } from "@/components/ui/notifications-center";

export default async function AdminNotificationsPage({
  params,
}: PageProps<"/[locale]/notifications">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <NotificationsCenter locale={locale} mode="admin" />;
}
