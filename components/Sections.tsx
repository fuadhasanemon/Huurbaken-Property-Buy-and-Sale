import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { PHONE_HREF } from "@/lib/site";

/** Shared sections that appear on several pages in the design. */

export async function StepsSection({ locale, id }: { locale: Locale; id?: string }) {
  const t = await getTranslations({ locale, namespace: "steps" });
  const n = ["1", "2", "3", "4"] as const;
  return (
    <section className="section dark" id={id}>
      <div className="wrap">
        <h2>{t("h")}</h2>
        <p className="muted">{t("p")}</p>
        <ol className="steps">
          {n.map((i) => (
            <li key={i}>
              <span className="when">{t(`${i}w`)}</span>
              <h3>{t(`${i}h`)}</h3>
              <p>{t(`${i}p`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export async function Faq({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "faq" });
  const n = ["1", "2", "3", "4", "5"] as const;
  return (
    <div className="faq">
      {n.map((i) => (
        <details key={i} open={i === "1"}>
          <summary>{t(`${i}q`)}</summary>
          <div>{t(`${i}a`)}</div>
        </details>
      ))}
    </div>
  );
}

export async function CtaSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  return (
    <section className="section dark">
      <div className="wrap cta">
        <h2>{t("h")}</h2>
        <div>
          <p>{t("p")}</p>
          <Link className="btn btn-primary btn-lg" href="/verkopen">{t("btn")}</Link>
          <p className="small muted" style={{ marginTop: "1rem" }}>
            <a href={PHONE_HREF}>{t("call")}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
