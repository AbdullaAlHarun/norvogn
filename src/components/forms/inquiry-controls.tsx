"use client";

import { useTranslations } from "next-intl";
import type { InquiryKind } from "@/lib/inquiries/contracts";
import type { SubmissionFeedback } from "./use-inquiry-submission";

export function InquiryHoneypot({ kind }: { kind: InquiryKind }) {
  const t = useTranslations("InquiryForm");
  return (
    <>
    <noscript><p>{t("noJavaScript")}</p></noscript>
    {/* Visually clipped text inputs can still receive browser contact autofill. */}
    <div hidden aria-hidden="true">
      <label htmlFor={`${kind}-website`}>{t("honeypot")}</label>
      <input id={`${kind}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" maxLength={200} />
    </div>
    </>
  );
}

export function InquiryFeedback({ feedback, className }: { feedback: SubmissionFeedback; className?: string }) {
  const t = useTranslations("InquiryForm");
  return (
    <div aria-live="polite" aria-atomic="true">
      {feedback && <p className={className} role={feedback === "success" ? "status" : "alert"}>{t(`feedback.${feedback}`)}</p>}
    </div>
  );
}
