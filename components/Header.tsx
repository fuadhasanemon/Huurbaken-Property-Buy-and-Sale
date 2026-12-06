"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LangSwitch } from "./LangSwitch";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  // Menu is open only for the path it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (p: string) => (pathname === p ? "page" : undefined);
  const close = () => setOpenOn(null);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="brand" href="/" aria-label={t("home")}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG logo, nothing to optimise */}
          <img src="/logo.svg" alt="Huurbaken" width={168} height={36} />
        </Link>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label={t("main")}>
          <Link href="/werkwijze" aria-current={current("/werkwijze")} onClick={close}>{t("how")}</Link>
          <Link href="/over-ons" aria-current={current("/over-ons")} onClick={close}>{t("about")}</Link>
          <Link href={{ pathname: "/", hash: "vragen" }} onClick={close}>{t("faq")}</Link>
        </nav>
        <div className="header-actions">
          <LangSwitch />
          <Link className="btn btn-primary" href="/verkopen">{t("cta")}</Link>
          <button
            className="menu-btn"
            type="button"
            aria-controls="nav"
            aria-expanded={open}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span className="sr-only">{t("menu")}</span>
            <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M3 7h20M3 13h20M3 19h20" stroke="#13211F" strokeWidth="2" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
