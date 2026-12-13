import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { SupportCenter } from "@/components/ui/support-center";

export default async function AdminSupportPage({
  params,
}: PageProps<"/[locale]/support">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SupportCenter locale={locale} mode="admin" />;
}
