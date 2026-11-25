import "server-only";
import type { InquiryKind, InquiryResponse } from "./contracts";
import { validateInquiry } from "./validation";
import { sendInquiry } from "./email";

const MAX_REQUEST_BYTES = 32 * 1024;
const BODY_TIMEOUT_MS = 5_000;

function respond(body: InquiryResponse, status: number) {
  return Response.json(body, { status, headers: {
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...(status === 429 ? { "Retry-After": "60" } : {}),
  } });
}

async function readBody(request: Request): Promise<string> {
  const length = request.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > MAX_REQUEST_BYTES)) throw new Error("size");
  const reader = request.body?.getReader();
  if (!reader) throw new Error("body");
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      (async () => {
        const decoder = new TextDecoder("utf-8", { fatal: true });
        let size = 0;
        let text = "";
        while (true) {
          const chunk = await reader.read();
          if (chunk.done) break;
          size += chunk.value.byteLength;
          if (size > MAX_REQUEST_BYTES) throw new Error("size");
          text += decoder.decode(chunk.value, { stream: true });
        }
        return text + decoder.decode();
      })(),
      new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("body")), BODY_TIMEOUT_MS); }),
    ]);
  } finally {
    clearTimeout(timer);
    void reader.cancel().catch(() => {});
  }
}

export async function handleInquiry(request: Request, kind: InquiryKind, deliver = sendInquiry) {
  // Public endpoints accept only same-origin JSON; no permissive CORS or forwarded-host trust.
  if (request.headers.get("origin") !== new URL(request.url).origin ||
      request.headers.get("sec-fetch-site") === "cross-site" ||
      request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json" ||
      ![null, "identity"].includes(request.headers.get("content-encoding"))) {
    return respond({ ok: false, code: "invalidRequest" }, 403);
  }

  let input: unknown;
  try {
    input = JSON.parse(await readBody(request));
  } catch (error) {
    return respond({ ok: false, code: error instanceof Error && error.message === "size" ? "requestTooLarge" : "invalidRequest" },
      error instanceof Error && error.message === "size" ? 413 : 400);
  }
  if (typeof input === "object" && input !== null && "website" in input && input.website !== "") {
    // Do not pretend that blocked submissions were accepted by Resend.
    return respond({ ok: false, code: "invalidRequest" }, 400);
  }
  const result = validateInquiry(kind, input);
  if (!result.success) return respond({ ok: false, code: "validation", fieldErrors: result.fieldErrors }, 422);

  try {
    const delivered = await deliver(result.inquiry);
    if (!delivered.ok) return respond(delivered, delivered.code === "rateLimited" ? 429 : delivered.code === "conflict" ? 409 : 503);
    return respond({ ok: true, reference: result.inquiry.data.submissionId }, 200);
  } catch {
    return respond({ ok: false, code: "failed" }, 503);
  }
}
