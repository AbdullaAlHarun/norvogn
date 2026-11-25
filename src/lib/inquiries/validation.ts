import "server-only";
import { z } from "zod";
import { equipmentOptions, inputLimits, productTypes, type FieldErrors, type InquiryKind, type ValidationCode } from "./contracts";

const singleLine = (max: number) => z.string({ error: "invalid" })
  .max(max, "tooLong").trim().regex(/^[^\u0000-\u001f\u007f]*$/u, "invalid");
const multiLine = (max: number) => z.string({ error: "invalid" })
  .max(max, "tooLong").trim().regex(/^[^\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]*$/u, "invalid")
  .transform((value) => value.replace(/\r\n?/g, "\n"));

const common = {
  locale: z.enum(["nb", "en"]),
  submissionId: z.uuid(),
  website: z.string().max(200).default(""),
  fullName: singleLine(inputLimits.fullName).min(1, "required"),
  email: singleLine(inputLimits.email).min(1, "required").pipe(z.email({ error: "emailInvalid" })),
  phone: singleLine(inputLimits.phone).default(""),
};

export const contactSchema = z.strictObject({
  ...common,
  message: multiLine(inputLimits.message).pipe(z.string().min(1, "required")),
  consent: z.literal(true, { error: "required" }),
});

export const quoteSchema = z.strictObject({
  ...common,
  productType: z.enum(productTypes, { error: "invalid" }).default("unsure"),
  model: singleLine(inputLimits.model).default(""),
  dimensions: singleLine(inputLimits.dimensions).default(""),
  equipment: z.array(z.enum(equipmentOptions, { error: "invalid" }), { error: "invalid" })
    .max(equipmentOptions.length, "invalid")
    .refine((values) => new Set(values).size === values.length, "invalid").default([]),
  concept: multiLine(inputLimits.concept).default(""),
  region: singleLine(inputLimits.region).default(""),
  comments: multiLine(inputLimits.comments).default(""),
  company: singleLine(inputLimits.company).default(""),
  privacy: z.literal(true, { error: "required" }),
});

export type ContactInquiry = z.infer<typeof contactSchema>;
export type QuoteInquiry = z.infer<typeof quoteSchema>;
export type ValidatedInquiry =
  | { kind: "contact"; data: ContactInquiry }
  | { kind: "quote"; data: QuoteInquiry };

export function validateInquiry(kind: InquiryKind, input: unknown):
  | { success: true; inquiry: ValidatedInquiry }
  | { success: false; fieldErrors: FieldErrors } {
  const result = kind === "contact" ? contactSchema.safeParse(input) : quoteSchema.safeParse(input);
  if (result.success) {
    // Keep the discriminant and its schema result together for template narrowing.
    return { success: true, inquiry: kind === "contact"
      ? { kind, data: result.data as ContactInquiry }
      : { kind, data: result.data as QuoteInquiry } };
  }
  const fieldErrors: FieldErrors = {};
  const fields = new Set([...Object.keys(inputLimits), "consent", "privacy", "productType", "equipment"]);
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (typeof field !== "string" || !fields.has(field)) continue;
    const code: ValidationCode = ["required", "emailInvalid", "tooLong"].includes(issue.message)
      ? issue.message as ValidationCode : "invalid";
    const key = field as keyof FieldErrors;
    fieldErrors[key] ??= code;
  }
  return { success: false, fieldErrors };
}
