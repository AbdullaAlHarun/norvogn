import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Leave actual asset directories, metadata files and APIs untouched. Unknown
  // page URLs containing a dot still need a locale and the translated 404.
  matcher: "/((?!api(?:/|$)|trpc(?:/|$)|_next(?:/|$)|_vercel(?:/|$)|images(?:/|$)|brand(?:/|$)|(?:favicon\\.ico|icon\\.svg|apple-icon\\.png|sitemap\\.xml|robots\\.txt|next\\.svg|vercel\\.svg|file\\.svg|globe\\.svg|window\\.svg)$).*)",
};
