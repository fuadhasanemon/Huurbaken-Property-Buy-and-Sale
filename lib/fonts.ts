import { Bricolage_Grotesque, Public_Sans } from "next/font/google";

// Self-hosted at build time by next/font: no request to Google at runtime.
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

export const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});
