"use client";

import type { MouseEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

/**
 * NL/EN pill. Plain links to the equivalent localised route, so it works without JS.
 * With JS it also carries the query string over (the sell form keeps its own state
 * in sessionStorage, see SellForm).
 */
export function LangSwitch() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const go = (target: Locale) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (target === locale) return;
    const query = Object.fromEntries(new URLSearchParams(window.location.search));
    router.replace({ pathname, query }, { locale: target, scroll: false });
  };

  return (
    <div className="lang" role="group" aria-label={t("lang")}>
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          lang={l}
          hrefLang={l}
          title={l === "nl" ? t("langNl") : t("langEn")}
          aria-current={l === locale ? "true" : undefined}
          onClick={go(l)}
          data-lang={l}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
