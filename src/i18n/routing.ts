import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["nb", "en"],
  defaultLocale: "nb",
  localePrefix: "as-needed",
  // The URL determines the language, including for returning visitors.
  localeDetection: false,
  localeCookie: false,
  // Shared internal route names with localized public paths.
  pathnames: {
    "/": "/",
    "/matvogner": "/matvogner",
    "/campere": { nb: "/campere", en: "/campers" },
    "/matvogner/[slug]": "/matvogner/[slug]",
    "/tilpasning": { nb: "/tilpasning", en: "/customization" },
    "/be-om-tilbud": { nb: "/tilbud", en: "/quote" },
    "/om-oss": { nb: "/om-oss", en: "/about" },
    "/kontakt": { nb: "/kontakt", en: "/contact" },
    "/guider": { nb: "/guider", en: "/guides" },
    "/guider/kjopsguide": { nb: "/guider/kjopsguide", en: "/guides/buying-guide" },
    "/guider/vanlige-sporsmal": { nb: "/guider/vanlige-sporsmal", en: "/guides/faq" },
    "/personvern": { nb: "/personvern", en: "/privacy-policy" },
  },
});
