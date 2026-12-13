import type { Locale } from "@/lib/i18n/config";

export const APP_URLS = {
  website: process.env.NEXT_PUBLIC_WEBSITE_URL ?? "http://localhost:3000",
  admin: process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://localhost:3001",
  superAdmin: process.env.NEXT_PUBLIC_SUPER_ADMIN_URL ?? "http://localhost:3002",
} as const;

export function getWebsiteUrl(locale: Locale, path = "") {
  return `${APP_URLS.website}/${locale}${path}`;
}

export function getAdminUrl(locale: Locale, path = "") {
  return `${APP_URLS.admin}/${locale}${path}`;
}

export function getSuperAdminUrl(locale: Locale, path = "") {
  return `${APP_URLS.superAdmin}/${locale}${path}`;
}
