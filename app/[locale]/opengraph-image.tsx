import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";

export const alt = "Huurbaken";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale });
  const font = await readFile(join(process.cwd(), "assets/fonts/BricolageGrotesque-Bold.ttf"));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0F3B3A", color: "#EEF1EC", padding: "72px 80px", fontFamily: "Bricolage" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="88" height="88" viewBox="0 0 48 48">
            <path fill="#EEF1EC" d="M4 46V24h5v-7h5v-7h5V3h10v7h5v7h5v7h5v22z" />
            <rect x="19" y="18" width="10" height="10" rx="1" fill="#F2B705" />
            <path fill="#0F3B3A" d="M19 46V36a5 5 0 0 1 10 0v10z" />
          </svg>
          <div style={{ fontSize: 64, letterSpacing: -1 }}>Huurbaken</div>
        </div>
        <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -1.5, maxWidth: 980 }}>{t("home.h1")}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ background: "#F2B705", color: "#13211F", padding: "16px 28px", borderRadius: 8, fontSize: 32 }}>{t("nav.cta")}</div>
          <div style={{ fontSize: 26, color: "#A9C1BB" }}>{t("nav.testLabel")}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Bricolage", data: font, weight: 700, style: "normal" }] },
  );
}
