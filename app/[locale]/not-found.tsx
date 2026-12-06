import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Skyline } from "@/components/Skyline";

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale });
  return (
    <main id="main">
      <title>{t("notFound.title")}</title>
      <meta name="robots" content="noindex" />
      <section className="hero" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <p className="muted" style={{ fontWeight: 600 }}>404</p>
          <h1 style={{ maxWidth: "14ch" }}>{t("notFound.h1")}</h1>
          <p className="lead" style={{ maxWidth: "48ch" }}>{t("notFound.p")}</p>
          <p style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem" }}>
            <Link className="btn btn-primary btn-lg" href="/verkopen">{t("nav.cta")}</Link>
            <Link className="btn btn-ghost btn-lg" href="/">{t("notFound.home")}</Link>
          </p>
        </div>
        <Skyline />
      </section>
    </main>
  );
}
