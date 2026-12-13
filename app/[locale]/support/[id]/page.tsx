import { notFound } from "next/navigation";
import { isLocale, LOCALES } from "@/lib/i18n/config";
import { SupportTicketDetail } from "@/components/ui/support-ticket-detail";

export function generateStaticParams() {
  const ids = ["01-2026", "02-2026", "03-2026"];
  return LOCALES.flatMap((locale) => ids.map((id) => ({ locale, id })));
}

export default async function AdminSupportTicketPage({
  params,
}: PageProps<"/[locale]/support/[id]">) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  return <SupportTicketDetail locale={locale} ticketId={id} mode="admin" />;
}
