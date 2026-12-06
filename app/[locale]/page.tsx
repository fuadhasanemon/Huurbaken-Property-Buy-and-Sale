import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { QuickForm } from "@/components/QuickForm";
import { Skyline } from "@/components/Skyline";
import { CtaSection, Faq, StepsSection } from "@/components/Sections";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return pageMetadata(locale, "/", "home");
}

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <circle cx="9" cy="9" r="9" fill="#0F3B3A" />
    <path d="M5 9.2l2.6 2.6L13 6.4" stroke="#F2B705" strokeWidth="2" fill="none" />
  </svg>
);

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const rows = ["1", "2", "3", "4"] as const;
  const cmpRows = ["r1", "r2", "r3", "r4", "r5"] as const;

  return (
    <main id="main">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>{t("home.h1")}</h1>
            <p className="lead">{t("home.lead")}</p>
            <ul className="trust">
              <li><Check /><span>{t("home.t1")}</span></li>
              <li><Check /><span>{t("home.t2")}</span></li>
              <li><Check /><span>{t("home.t3")}</span></li>
            </ul>
          </div>
          <QuickForm action={getPathname({ locale, href: "/verkopen" })} />
        </div>
        <Skyline />
      </section>

      <section className="section white">
        <div className="wrap split">
          <div>
            <h2>{t("sit.h")}</h2>
            <p className="muted">{t("sit.p")}</p>
          </div>
          <ul className="rows">
            {rows.map((i) => (
              <li key={i}><h3>{t(`sit.${i}h`)}</h3><p>{t(`sit.${i}p`)}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <StepsSection locale={locale} id="werkwijze" />

      <section className="section">
        <div className="wrap">
          <h2 style={{ maxWidth: "18ch" }}>{t("cmp.h")}</h2>
          <div className="table-scroll" tabIndex={0} role="region" aria-label={t("cmp.h")}>
            <table className="compare">
              <thead>
                <tr>
                  <td></td>
                  <th className="us" scope="col">{t("cmp.us")}</th>
                  <th scope="col">{t("cmp.agent")}</th>
                  <th scope="col">{t("cmp.empty")}</th>
                </tr>
              </thead>
              <tbody>
                {cmpRows.map((r) => (
                  <tr key={r}>
                    <th scope="row">{t(`cmp.${r}`)}</th>
                    <td className="us">{t(`cmp.${r}a`)}</td>
                    <td>{t(`cmp.${r}b`)}</td>
                    <td>{t(`cmp.${r}c`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section white" id="wat-wij-kopen">
        <div className="wrap">
          <h2>{t("types.h")}</h2>
          <p className="muted">{t("types.p")}</p>
          <div className="types">
            <div>
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="#0F3B3A" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="4" width="26" height="36" /><path d="M15 11h4M25 11h4M15 19h4M25 19h4M15 27h4" /><rect x="25" y="27" width="4" height="4" fill="#F2B705" stroke="none" /><path d="M19 40v-6h6v6" /></svg>
              <h3>{t("types.1h")}</h3><p>{t("types.1p")}</p>
            </div>
            <div>
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="#0F3B3A" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M6 40V20L22 6l16 14v20z" /><rect x="18" y="18" width="8" height="8" fill="#F2B705" stroke="none" /><path d="M18 40v-8h8v8" /></svg>
              <h3>{t("types.2h")}</h3><p>{t("types.2p")}</p>
            </div>
            <div>
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="#0F3B3A" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M4 40V16h7v-6h6V4h10v6h6v6h7v24z" /><path d="M11 22h4M19 22h6M29 22h4M11 30h4M29 30h4" /><rect x="19" y="28" width="6" height="5" fill="#F2B705" stroke="none" /></svg>
              <h3>{t("types.3h")}</h3><p>{t("types.3p")}</p>
            </div>
            <div>
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="#0F3B3A" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M8 40V8h28v32z" /><path d="M8 26h28M14 14h4M26 14h4M14 40v-9h16v9" /><rect x="26" y="18" width="4" height="4" fill="#F2B705" stroke="none" /></svg>
              <h3>{t("types.4h")}</h3><p>{t("types.4p")}</p>
            </div>
          </div>
          <div className="band" style={{ marginTop: "3rem" }}>
            <svg width="72" height="72" viewBox="0 0 48 48" aria-hidden="true"><circle cx="16" cy="24" r="9" fill="none" stroke="#0F3B3A" strokeWidth="3" /><circle cx="16" cy="24" r="3" fill="#F2B705" /><path d="M25 24h18M37 24v6M42 24v4" stroke="#0F3B3A" strokeWidth="3" fill="none" /></svg>
            <div><h3>{t("ten.h")}</h3><p className="muted" style={{ margin: 0 }}>{t("ten.p")}</p></div>
          </div>
        </div>
      </section>

      <section className="section" id="vragen">
        <div className="wrap split">
          <div>
            <h2>{t("faq.h")}</h2>
            <Link href={{ pathname: "/werkwijze", hash: "vragen" }}>{t("faq.more")}</Link>
          </div>
          <Faq locale={locale} />
        </div>
      </section>

      <CtaSection locale={locale} />
    </main>
  );
}
