import "server-only";

export type InquiryRateLimitBinding = {
  limit(options: { key: string }): Promise<{ success: boolean }>;
};

declare global {
  interface CloudflareEnv {
    INQUIRY_RATE_LIMITER?: InquiryRateLimitBinding;
  }
}

export async function checkInquiryRateLimit(request: Request, limiter?: InquiryRateLimitBinding): Promise<"allowed" | "limited" | "unavailable"> {
  // The Cloudflare edge supplies CF-Connecting-IP. Missing IPs share a safe bucket;
  // never trust X-Forwarded-For or client-supplied form fields as identity.
  if (!limiter) return "unavailable";
  const key = `${new URL(request.url).hostname}:${request.headers.get("CF-Connecting-IP") ?? "unidentified"}`;
  try {
    return (await limiter.limit({ key })).success ? "allowed" : "limited";
  } catch {
    // Missing/failed platform protection must not turn into unlimited email sends.
    return "unavailable";
  }
}
