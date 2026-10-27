import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["nb", "en"],
  defaultLocale: "nb",
  localePrefix: "as-needed",
  // The URL determines the language, including for returning visitors.
  localeDetection: false,
  localeCookie: false,
  // Mappings only: these pages will be implemented in later tasks.
  pathnames: {
    "/": "/",
    "/matvogner": { nb: "/matvogner", en: "/food-trailers" },
    "/foodtrucks": { nb: "/foodtrucks", en: "/food-trucks" },
    "/tilpasning": { nb: "/tilpasning", en: "/customization" },
    "/be-om-tilbud": { nb: "/be-om-tilbud", en: "/request-a-quote" },
    "/om-oss": { nb: "/om-oss", en: "/about" },
    "/kontakt": { nb: "/kontakt", en: "/contact" },
    "/guider": { nb: "/guider", en: "/guides" },
    "/guider/kjopsguide": { nb: "/guider/kjopsguide", en: "/guides/buying-guide" },
    "/guider/vanlige-sporsmal": { nb: "/guider/vanlige-sporsmal", en: "/guides/faq" },
    "/personvern": { nb: "/personvern", en: "/privacy-policy" },
  },
});
