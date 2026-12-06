import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { PHONE_HREF } from "@/lib/site";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "foot" });
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element -- static SVG logo */}
            <img src="/logo-inverse.svg" alt="Huurbaken" width={168} height={36} style={{ height: 32, width: "auto", marginBottom: "1.25rem" }} loading="lazy" />
            <p>{t("about")}</p>
          </div>
          <div>
            <h2 className="foot-h">{t("sell")}</h2>
            <ul>
              <li><Link href="/verkopen">{t("request")}</Link></li>
              <li><Link href="/werkwijze">{t("process")}</Link></li>
              <li><Link href={{ pathname: "/", hash: "wat-wij-kopen" }}>{t("types")}</Link></li>
              <li><Link href={{ pathname: "/", hash: "vragen" }}>{t("faq")}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="foot-h">{t("company")}</h2>
            <ul>
              <li><Link href="/over-ons">{t("about2")}</Link></li>
              <li><Link href="/merk">{t("brand")}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="foot-h">{t("contact")}</h2>
            <ul>
              <li><a href={PHONE_HREF}>020 123 45 67</a></li>
              <li><a href="mailto:aankoop@huurbaken.example">aankoop@huurbaken.example</a></li>
              <li>{t("hours")}</li>
              <li>Herengracht 100, 1015 BS Amsterdam</li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>{t("rights")}</span>
          <span>
            <Link href="/privacy">{t("privacy")}</Link> &nbsp; <Link href={{ pathname: "/privacy", hash: "voorwaarden" }}>{t("terms")}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
