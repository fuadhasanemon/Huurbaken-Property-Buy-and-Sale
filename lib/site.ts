import { getPathname } from "@/i18n/navigation";
import { routing, type AppPathname, type Locale } from "@/i18n/routing";

/** Absolute site origin, never hardcoded: NEXT_PUBLIC_SITE_URL, else the Vercel URL, else localhost. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export function localizedPath(locale: Locale, href: AppPathname): string {
  return getPathname({ locale, href });
}

export function absoluteUrl(locale: Locale, href: AppPathname): string {
  return `${siteUrl()}${localizedPath(locale, href)}`;
}

/** canonical + hreflang alternates (nl, en, x-default) for a route. */
export function alternatesFor(locale: Locale, href: AppPathname) {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = absoluteUrl(l, href);
  languages["x-default"] = absoluteUrl(routing.defaultLocale, href);
  return { canonical: absoluteUrl(locale, href), languages };
}

export const PHONE_HREF = "tel:+31201234567";
