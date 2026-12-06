import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { routing } from "@/i18n/routing";
import { bricolage, publicSans } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrganizationJsonLd } from "@/components/OrganizationJsonLd";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export const viewport: Viewport = { themeColor: "#0F3B3A" };

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale });
  return {
    metadataBase: new URL(siteUrl()),
    title: t("home.title"),
    description: t("seo.home"),
    applicationName: "Huurbaken",
    openGraph: {
      siteName: "Huurbaken",
      type: "website",
      locale: locale === "nl" ? "nl_NL" : "en_GB",
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const messages = await getMessages({ locale });
  // Client components only need these namespaces.
  const clientMessages = { nav: messages.nav, quick: messages.quick, sell: messages.sell, form: messages.form };

  return (
    <html lang={locale} className={`${bricolage.variable} ${publicSans.variable}`}>
      <body>
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <a className="skip" href="#main">{t("nav.skip")}</a>
          <aside className="test-flag" aria-label={t("nav.testLabel")}>{t("meta.flag")}</aside>
          <Header />
          {children}
          <Footer locale={locale} />
        </NextIntlClientProvider>
        <OrganizationJsonLd locale={locale} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
