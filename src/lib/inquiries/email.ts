import "server-only";
import { Resend } from "resend";
import { z } from "zod";
import type { SubmissionError } from "./contracts";
import type { ValidatedInquiry } from "./validation";
import { renderInquiryEmail } from "./templates";

const configSchema = z.object({
  apiKey: z.string().trim().min(1),
  from: z.string().trim().min(1).max(320).refine((value) => {
    if (/[\r\n]/.test(value)) return false;
    const address = value.match(/^[^<>]*<([^<>]+)>$/)?.[1] ?? value;
    return z.email().safeParse(address).success;
  }),
  to: z.email(),
});

export async function sendInquiry(inquiry: ValidatedInquiry): Promise<
  { ok: true } | { ok: false; code: SubmissionError }
> {
  // Resend's debug mode may log provider errors. Fail closed rather than log PII.
  if (process.env.RESEND_DEBUG === "true") return { ok: false, code: "unavailable" };
  const config = configSchema.safeParse({
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_TO,
  });
  if (!config.success) return { ok: false, code: "unavailable" };

  try {
    // Lazy initialization keeps build-time imports independent of runtime secrets.
    // Pin the official API origin rather than accepting RESEND_BASE_URL overrides.
    const resend = new Resend(config.data.apiKey, { baseUrl: "https://api.resend.com" });
    const result = await resend.emails.send({
      from: config.data.from,
      to: [config.data.to],
      replyTo: inquiry.data.email,
      ...renderInquiryEmail(inquiry),
    }, {
      idempotencyKey: `norvogn/${inquiry.kind}/${inquiry.data.submissionId}`,
      signal: AbortSignal.timeout(15_000),
    });
    if (result.error) {
      if (result.error.name === "concurrent_idempotent_requests" || result.error.name === "rate_limit_exceeded") {
        return { ok: false, code: "rateLimited" };
      }
      if (result.error.name === "invalid_idempotent_request") return { ok: false, code: "conflict" };
      return { ok: false, code: "failed" };
    }
    return result.data?.id ? { ok: true } : { ok: false, code: "failed" };
  } catch {
    // Never return or log SDK errors, credentials, addresses or enquiry contents.
    return { ok: false, code: "failed" };
  }
}
