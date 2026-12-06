import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { AppPathname, Locale } from "@/i18n/routing";
import { alternatesFor } from "./site";

type MetaKey = "home" | "sell" | "thx" | "how" | "about" | "brand" | "privacy";
const titleKey = {
  home: "home.title",
  sell: "sell.title",
  thx: "thx.title",
  how: "how.title",
  about: "about.title",
  brand: "brand.title",
  privacy: "privacy.title",
} as const;

/** Per-locale title, description, canonical, hreflang and Open Graph for a route. */
export async function pageMetadata(
  locale: Locale,
  href: AppPathname,
  key: MetaKey,
  extra: Partial<Metadata> = {},
): Promise<Metadata> {
  const t = await getTranslations({ locale });
  const title = t(titleKey[key]);
  const description = t(`seo.${key}`);
  const alternates = alternatesFor(locale, href);
  // Setting openGraph here replaces the file-based image, so reference it explicitly.
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: t("home.h1") };
  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: "Huurbaken",
      type: "website",
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      alternateLocale: locale === "nl" ? "en_GB" : "nl_NL",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    ...extra,
  };
}
