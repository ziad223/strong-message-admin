import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cairo, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { getDirection, isLocale, LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { AdminShell } from "@/components/admin/admin-shell";

const fontArabic = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-ar",
  display: "swap",
});

const fontEnglish = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-en",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#059669",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);

  return {
    applicationName: "Store Message Admin",
    title: {
      default: `Workspace | ${dict.meta.brandName}`,
      template: "%s | Store Message Admin",
    },
    description: dict.meta.siteDescription,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function AdminLocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const dir = getDirection(locale);
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fontArabic.variable} ${fontEnglish.variable} ${fontMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col overflow-x-clip font-sans selection:bg-emerald-500/20 selection:text-emerald-900"
      >
        <AdminShell locale={locale} dict={dict}>
          {children}
        </AdminShell>
      </body>
    </html>
  );
}
