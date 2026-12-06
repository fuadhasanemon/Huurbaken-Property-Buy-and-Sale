import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { Skyline } from "@/components/Skyline";

export async function generateMetadata({ params }: PageProps<"/[locale]/bedankt">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  // A confirmation page has no search value.
  return pageMetadata(locale, "/bedankt", "thx", { robots: { index: false, follow: true } });
}

export default async function ThanksPage({ params }: PageProps<"/[locale]/bedankt">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "thx" });

  return (
    <main id="main">
      <section className="hero" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <svg width="64" height="64" viewBox="0 0 48 48" aria-hidden="true" style={{ marginBottom: "1.5rem" }}>
            <path fill="#0F3B3A" d="M4 46V24h5v-7h5v-7h5V3h10v7h5v7h5v7h5v22z" />
            <rect x="19" y="18" width="10" height="10" rx="1" fill="#F2B705" />
            <path fill="#EEF1EC" d="M19 46V36a5 5 0 0 1 10 0v10z" />
          </svg>
          <h1 style={{ maxWidth: "14ch" }}>{t("h1")}</h1>
          <p className="lead" style={{ maxWidth: "48ch" }}>{t("p")}</p>
          <p style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem" }}>
            <Link className="btn btn-dark btn-lg" href="/werkwijze">{t("how")}</Link>
            <Link className="btn btn-ghost btn-lg" href="/">{t("home")}</Link>
          </p>
        </div>
        <Skyline lit />
      </section>
    </main>
  );
}
