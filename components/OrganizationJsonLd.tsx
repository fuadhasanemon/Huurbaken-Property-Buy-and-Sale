import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, siteUrl } from "@/lib/site";

export async function OrganizationJsonLd({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Huurbaken",
    legalName: "Huurbaken GmbH",
    url: absoluteUrl(locale, "/"),
    logo: `${siteUrl()}/icon-512.png`,
    description: t("foot.about"),
    email: "aankoop@huurbaken.example",
    telephone: "+31 20 123 45 67",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Herengracht 100",
      postalCode: "1015 BS",
      addressLocality: "Amsterdam",
      addressCountry: "NL",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
