import { handleInquiry } from "@/lib/inquiries/handler";
import { checkInquiryRateLimit } from "@/lib/inquiries/rate-limit";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const runtime = "nodejs";

export async function POST(request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (kind !== "contact" && kind !== "quote") {
    return Response.json({ ok: false, code: "invalidRequest" }, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  let limit: Awaited<ReturnType<typeof checkInquiryRateLimit>> = "unavailable";
  try {
    const { env } = await getCloudflareContext({ async: true });
    limit = await checkInquiryRateLimit(request, env.INQUIRY_RATE_LIMITER);
  } catch {
    // A Node-only server without Cloudflare bindings fails closed as well.
  }
  if (limit !== "allowed") {
    return Response.json({ ok: false, code: limit === "limited" ? "rateLimited" : "unavailable" }, {
      status: limit === "limited" ? 429 : 503,
      headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...(limit === "limited" ? { "Retry-After": "60" } : {}) },
    });
  }
  return handleInquiry(request, kind);
}
