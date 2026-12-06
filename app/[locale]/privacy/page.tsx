import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return pageMetadata(locale, "/privacy", "privacy");
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  return (
    <main id="main">
      <section className="page-head">
        <div className="wrap">
          <h1>{t("privacy.h1")}</h1>
          <p className="lead">{t("privacy.lead")}</p>
        </div>
      </section>
      <section className="section white">
        <div className="wrap prose">
          <h2 style={{ marginTop: 0 }}>{t("privacy.h2a")}</h2>
          <p>{t("privacy.pa")}</p>
          <h2>{t("privacy.h2b")}</h2>
          <p>{t("privacy.pb")}</p>
          <h2>{t("privacy.h2c")}</h2>
          <p>{t("privacy.pc")}</p>
          <h2 id="voorwaarden">{t("privacy.h2d")}</h2>
          <p>{t("privacy.pd")}</p>
          <p style={{ marginTop: "2.5rem" }}>
            <Link className="btn btn-primary btn-lg" href="/verkopen">{t("nav.cta")}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
