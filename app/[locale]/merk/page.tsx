/* eslint-disable @next/next/no-img-element -- static SVG logo specimens */
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import s from "./merk.module.css";

export async function generateMetadata({ params }: PageProps<"/[locale]/merk">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return pageMetadata(locale, "/merk", "brand");
}

const swatches = [
  { name: "Gracht", hex: "#0F3B3A", use: "use1" },
  { name: "Baken", hex: "#F2B705", use: "use2" },
  { name: "Kalk", hex: "#EEF1EC", use: "use3" },
  { name: "Inkt", hex: "#13211F", use: "use4" },
  { name: "Steen", hex: "#5E706B", use: "use5" },
  { name: "Lijn", hex: "#C9D6D1", use: "use6" },
] as const;

export default async function BrandPage({ params }: PageProps<"/[locale]/merk">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "brand" });
  const tAll = await getTranslations({ locale });

  return (
    <main id="main">
      <section className="page-head">
        <div className="wrap">
          <h1>{t("h1")}</h1>
          <p className="lead">{t.rich("lead", { em: (c) => <em>{c}</em> })}</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <h2>{t("logoH")}</h2>
          <p className="muted">{t("logoP")}</p>
          <div className={s.logos}>
            <div style={{ background: "var(--kalk)" }}><img src="/logo.svg" alt={t("logoAlt1")} width={340} height={73} style={{ width: "100%", maxWidth: 340, height: "auto" }} loading="lazy" /></div>
            <div style={{ background: "var(--gracht)" }}><img src="/logo-inverse.svg" alt={t("logoAlt2")} width={200} height={43} style={{ width: "100%", maxWidth: 200, height: "auto" }} loading="lazy" /></div>
            <div style={{ background: "var(--wit)" }}><img src="/favicon.svg" alt={t("logoAlt3")} width={96} height={96} loading="lazy" /></div>
          </div>
          <p className="small muted" style={{ marginTop: "1rem" }}>
            {t("files")}: public/logo.svg, public/logo-inverse.svg, public/logo-mark.svg, app/icon.svg, app/favicon.ico, app/apple-icon.png
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>{t("colourH")}</h2>
          <p className="muted">{t("colourP")}</p>
          <div className={s.sw}>
            {swatches.map((c) => (
              <div key={c.name}>
                <i style={{ background: c.hex }} />
                <p><b>{c.name}</b>{c.hex}<br />{t(c.use)}</p>
              </div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: "1.25rem" }}>{t("contrast")}</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <h2>{t("typeH")}</h2>
          <div className={s.spec}>
            <small>{t("typeDisplay")}</small>
            <span style={{ font: "700 clamp(2rem,5vw,3.5rem)/1.05 var(--f-display)", fontVariationSettings: "'wdth' 88", letterSpacing: "-.02em" }}>{tAll("home.h1").split(".")[0]}.</span>
          </div>
          <div className={s.spec}>
            <small>{t("typeH3")}</small>
            <span style={{ font: "700 var(--t-md)/1.2 var(--f-display)" }}>{tAll("ten.h")}</span>
          </div>
          <div className={s.spec}>
            <small>{t("typeBody")}</small>
            <p style={{ margin: 0 }}>{tAll("home.lead")}</p>
          </div>
          <div className={s.spec}>
            <small>{t("typeUi")}</small>
            <span>
              <span className="btn btn-primary">{tAll("nav.cta")}</span> &nbsp; <span className="btn btn-dark">{tAll("sell.next")}</span> &nbsp; <span className="btn btn-ghost">{tAll("sell.back")}</span>
            </span>
          </div>
          <p className="small muted" style={{ marginTop: "1rem" }}>{t("typeNote")}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>{t("voiceH")}</h2>
          <ul className="rows">
            <li><h3>{t("v1h")}</h3><p>{t("v1p")}</p></li>
            <li><h3>{t("v2h")}</h3><p>{t("v2p")}</p></li>
            <li><h3>{t("v3h")}</h3><p>{t("v3p")}</p></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
