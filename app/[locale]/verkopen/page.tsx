import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { PHONE_HREF } from "@/lib/site";
import { SellForm } from "@/components/SellForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/verkopen">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return pageMetadata(locale, "/verkopen", "sell");
}

export default async function SellPage({ params }: PageProps<"/[locale]/verkopen">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "sell" });

  return (
    <main id="main">
      <section className="page-head" style={{ border: 0, paddingBottom: "1.5rem" }}>
        <div className="wrap">
          <h1>{t("h1")}</h1>
          <p className="lead">{t("lead")}</p>
        </div>
      </section>
      <section style={{ paddingBottom: "6rem" }}>
        <div className="wrap sell-layout">
          <SellForm locale={locale} />
          <aside className="aside-card" aria-labelledby="aside-h">
            <h2 id="aside-h" style={{ fontSize: "var(--t-lg)" }}>{t("aside.h")}</h2>
            <ul>
              <li>{t("aside.1")}</li>
              <li>{t("aside.2")}</li>
              <li>{t("aside.3")}</li>
            </ul>
            <div className="person">
              <div className="avatar" aria-hidden="true">SV</div>
              <p className="small" style={{ margin: 0 }}>{t("aside.who")}</p>
            </div>
            <p className="small" style={{ margin: "1.25rem 0 0" }}>
              <a href={PHONE_HREF}>020 123 45 67</a>
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
