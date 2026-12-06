import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { CtaSection, Faq, StepsSection } from "@/components/Sections";

export async function generateMetadata({ params }: PageProps<"/[locale]/werkwijze">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return pageMetadata(locale, "/werkwijze", "how");
}

const rowStyle = { gridTemplateColumns: "1fr" };
const pStyle = { color: "var(--inkt)" };

export default async function HowPage({ params }: PageProps<"/[locale]/werkwijze">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const crit = ["1", "2", "3", "4", "5"] as const;
  const docs = ["1", "2", "3", "4"] as const;

  return (
    <main id="main">
      <section className="page-head">
        <div className="wrap">
          <h1>{t("how.h1")}</h1>
          <p className="lead">{t("how.lead")}</p>
        </div>
      </section>

      <StepsSection locale={locale} />

      <section className="section white">
        <div className="wrap split">
          <div>
            <h2>{t("how.crit.h")}</h2>
            <ul className="rows">
              {crit.map((i) => <li key={i} style={rowStyle}><p style={pStyle}>{t(`how.crit.${i}`)}</p></li>)}
            </ul>
          </div>
          <div>
            <h2>{t("how.docs.h")}</h2>
            <ul className="rows">
              {docs.map((i) => <li key={i} style={rowStyle}><p style={pStyle}>{t(`how.docs.${i}`)}</p></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="vragen">
        <div className="wrap split">
          <h2>{t("faq.h")}</h2>
          <Faq locale={locale} />
        </div>
      </section>

      <CtaSection locale={locale} />
    </main>
  );
}
