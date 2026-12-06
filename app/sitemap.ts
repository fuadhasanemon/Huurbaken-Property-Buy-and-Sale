import type { MetadataRoute } from "next";
import { appPathnames, routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/site";

// The thank-you page is noindex, so it is left out.
const PRIORITY: Partial<Record<(typeof appPathnames)[number], number>> = { "/": 1, "/verkopen": 0.9 };

export default function sitemap(): MetadataRoute.Sitemap {
  return appPathnames
    .filter((p) => p !== "/bedankt")
    .flatMap((href) =>
      routing.locales.map((locale) => ({
        url: absoluteUrl(locale, href),
        changeFrequency: "monthly" as const,
        priority: PRIORITY[href] ?? 0.6,
        alternates: {
          languages: {
            ...Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, href)])),
            "x-default": absoluteUrl(routing.defaultLocale, href),
          },
        },
      })),
    );
}
