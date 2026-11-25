// Safe to import in the browser. Secrets and email delivery live in server-only modules.
export const productTypes = ["trailer", "truck", "unsure"] as const;
export const equipmentOptions = ["cooking", "refrigeration", "water", "ventilation", "storage", "lighting", "branding"] as const;

export const inputLimits = {
  fullName: 120, email: 254, phone: 40, message: 3000,
  model: 100, dimensions: 120, concept: 3000, region: 160,
  comments: 3000, company: 160,
} as const;

export type InquiryKind = "contact" | "quote";
export type InquiryField = keyof typeof inputLimits | "consent" | "privacy" | "productType" | "equipment";
export type ValidationCode = "required" | "emailInvalid" | "tooLong" | "invalid";
export type FieldErrors = Partial<Record<InquiryField, ValidationCode>>;
export type SubmissionError = "validation" | "invalidRequest" | "requestTooLarge" | "rateLimited" | "unavailable" | "failed" | "conflict" | "expired";
export type InquiryResponse =
  | { ok: true; reference: string }
  | { ok: false; code: SubmissionError; fieldErrors?: FieldErrors };
