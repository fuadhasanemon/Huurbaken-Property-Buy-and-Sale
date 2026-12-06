import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { CtaSection } from "@/components/Sections";

export async function generateMetadata({ params }: PageProps<"/[locale]/over-ons">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return pageMetadata(locale, "/over-ons", "about");
}

const team = [
  { initials: "SV", name: "Sanne de Vries", role: "1" },
  { initials: "JB", name: "Jeroen Bakker", role: "2" },
  { initials: "LJ", name: "Lotte Jansen", role: "3" },
  { initials: "MK", name: "Markus Keller", role: "4" },
] as const;

const timeline = [
  { year: "2019", key: "t1" },
  { year: "2021", key: "t2" },
  { year: "2024", key: "t3" },
  { year: "2026", key: "t4" },
] as const;

export default async function AboutPage({ params }: PageProps<"/[locale]/over-ons">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <main id="main">
      <section className="page-head">
        <div className="wrap">
          <h1>{t("h1")}</h1>
          <p className="lead">{t("lead")}</p>
          <dl className="facts">
            <div><dt>{t("f1")}</dt><dd>{t("f1v")}</dd></div>
            <div><dt>{t("f2")}</dt><dd>{t("f2v")}</dd></div>
            <div><dt>{t("f3")}</dt><dd>{t("f3v")}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div>
            <h2>{t("story.h")}</h2>
            <p>{t("story.p1")}</p>
            <p>{t("story.p2")}</p>
          </div>
          <div>
            <h2>{t("time.h")}</h2>
            <ol className="timeline">
              {timeline.map((e) => (
                <li key={e.year}><time dateTime={e.year}>{e.year}</time><p>{t(e.key)}</p></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>{t("team.h")}</h2>
          <p className="muted">{t("team.p")}</p>
          <div className="types">
            {team.map((p) => (
              <div key={p.initials}>
                <div className="avatar" aria-hidden="true">{p.initials}</div>
                <h3 style={{ marginTop: "1rem" }}>{p.name}</h3>
                <p>{t(`team.${p.role}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection locale={locale} />
    </main>
  );
}
