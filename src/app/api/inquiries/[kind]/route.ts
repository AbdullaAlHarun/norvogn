import { handleInquiry } from "@/lib/inquiries/handler";

export const runtime = "nodejs";

export async function POST(request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (kind !== "contact" && kind !== "quote") {
    return Response.json({ ok: false, code: "invalidRequest" }, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  return handleInquiry(request, kind);
}
