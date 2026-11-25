"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { inputLimits, type FieldErrors, type InquiryField, type InquiryKind, type InquiryResponse, type SubmissionError } from "@/lib/inquiries/contracts";

type Values = Record<string, string | boolean | string[]>;
export type DisplayErrors = Partial<Record<InquiryField, string>>;
export type SubmissionFeedback = "success" | SubmissionError | null;
const errors = new Set<SubmissionError>(["validation", "invalidRequest", "requestTooLarge", "rateLimited", "unavailable", "failed", "conflict", "expired"]);
const validationCodes = new Set(["required", "emailInvalid", "tooLong", "invalid"]);

export function focusFirstError(form: HTMLFormElement, fieldErrors: DisplayErrors) {
  requestAnimationFrame(() => {
    for (const control of form.elements) {
      if ((control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) && fieldErrors[control.name as InquiryField]) {
        control.focus();
        break;
      }
    }
  });
}

export function useInquirySubmission(kind: InquiryKind) {
  const locale = useLocale();
  const t = useTranslations("InquiryForm");
  const busy = useRef(false);
  const attempt = useRef<{ fingerprint: string; id: string; createdAt: number } | null>(null);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback>(null);

  function displayErrors(fieldErrors: FieldErrors = {}): DisplayErrors {
    const translated: DisplayErrors = {};
    for (const [field, code] of Object.entries(fieldErrors)) {
      if (!validationCodes.has(code)) continue;
      const limit = Object.hasOwn(inputLimits, field) ? inputLimits[field as keyof typeof inputLimits] : 0;
      translated[field as InquiryField] = code === "tooLong" ? t("errors.tooLong", { max: limit }) : t(`errors.${code}`);
    }
    return translated;
  }

  async function submit(values: Values): Promise<InquiryResponse | undefined> {
    // Ref closes the gap before React renders the disabled button.
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setFeedback(null);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25_000);
    try {
      const fingerprint = JSON.stringify({ locale, ...values });
      if (attempt.current?.fingerprint === fingerprint && Date.now() - attempt.current.createdAt >= 23 * 60 * 60 * 1000) {
        setFeedback("expired");
        return { ok: false, code: "expired" };
      }
      if (attempt.current?.fingerprint !== fingerprint) {
        attempt.current = { fingerprint, id: crypto.randomUUID(), createdAt: Date.now() };
      }
      const current = attempt.current!;
      const response = await fetch(`/api/inquiries/${kind}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, submissionId: current.id, ...values }),
        signal: controller.signal,
      });
      const body: unknown = await response.json().catch(() => null);
      if (response.ok && typeof body === "object" && body !== null && "ok" in body && body.ok === true &&
          "reference" in body && body.reference === current.id) {
        attempt.current = null;
        setFeedback("success");
        return { ok: true, reference: current.id };
      }
      let result: InquiryResponse = { ok: false, code: response.status === 429 ? "rateLimited" : "failed" };
      if (typeof body === "object" && body !== null && "ok" in body && body.ok === false &&
          "code" in body && typeof body.code === "string" && errors.has(body.code as SubmissionError)) {
        const fieldErrors: FieldErrors = {};
        if ("fieldErrors" in body && typeof body.fieldErrors === "object" && body.fieldErrors !== null) {
          for (const [field, code] of Object.entries(body.fieldErrors)) {
            if ((Object.hasOwn(inputLimits, field) || ["consent", "privacy", "equipment", "productType"].includes(field)) &&
                typeof code === "string" && validationCodes.has(code)) {
              fieldErrors[field as InquiryField] = code as NonNullable<FieldErrors[InquiryField]>;
            }
          }
        }
        result = { ok: false, code: body.code as SubmissionError, fieldErrors };
      }
      setFeedback(result.code);
      return result;
    } catch {
      // Keep the attempt ID and all form data for a safe retry after uncertain delivery.
      setFeedback("failed");
      return { ok: false, code: "failed" };
    } finally {
      clearTimeout(timer);
      busy.current = false;
      setPending(false);
    }
  }

  return { pending, feedback, submit, displayErrors, clearFeedback: () => setFeedback(null) };
}
