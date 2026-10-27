import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Leave API requests, framework internals, and static files untouched.
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
