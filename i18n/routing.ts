import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["nl", "en"],
  defaultLocale: "nl",
  localePrefix: "always",
  // Internal (Dutch) route -> public slug per locale.
  pathnames: {
    "/": "/",
    "/verkopen": { nl: "/verkopen", en: "/sell" },
    "/bedankt": { nl: "/bedankt", en: "/thank-you" },
    "/werkwijze": { nl: "/werkwijze", en: "/how-it-works" },
    "/over-ons": { nl: "/over-ons", en: "/about" },
    "/merk": { nl: "/merk", en: "/brand" },
    "/privacy": "/privacy",
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
export const appPathnames = Object.keys(routing.pathnames) as AppPathname[];
