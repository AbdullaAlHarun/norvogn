"use client";

import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { InquiryFeedback, InquiryHoneypot } from "@/components/forms/inquiry-controls";
import { focusFirstError, useInquirySubmission, type DisplayErrors } from "@/components/forms/use-inquiry-submission";
import { inputLimits } from "@/lib/inquiries/contracts";
import styles from "./contact-form.module.css";

type RequiredField = "fullName" | "email" | "message" | "consent";
type FormControl = HTMLInputElement | HTMLTextAreaElement;

export function ContactForm() {
  const t = useTranslations("ContactForm");
  const status = useTranslations("InquiryForm");
  const submission = useInquirySubmission("contact");
  const [errors, setErrors] = useState<DisplayErrors>({});

  function errorFor(field: RequiredField, control: FormControl) {
    let error = "";

    if (field === "consent") {
      if (!(control as HTMLInputElement).checked) error = t("errors.consent");
    } else if (!control.value.trim()) {
      error = t(`errors.${field}`);
    } else if (field === "email" && control.validity.typeMismatch) {
      error = t("errors.emailInvalid");
    } else if (control.value.length > control.maxLength) {
      error = status("errors.tooLong", { max: control.maxLength });
    }
    return error;
  }

  function validateField(field: RequiredField, control: FormControl) {
    setErrors((previous) => ({ ...previous, [field]: errorFor(field, control) }));
  }

  function fieldProps(field: RequiredField) {
    return {
      id: `contact-${field}`,
      name: field,
      required: true,
      disabled: submission.pending,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
      onBlur: (event: FocusEvent<FormControl>) => validateField(field, event.currentTarget),
      onChange: (event: ChangeEvent<FormControl>) => {
        if (errors[field] || field === "consent") validateField(field, event.currentTarget);
      },
    };
  }

  function fieldError(field: RequiredField | "phone") {
    return errors[field] ? (
      <p id={`contact-${field}-error`} className={styles.error} role="status">
        {errors[field]}
      </p>
    ) : null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submission.pending) return;
    submission.clearFeedback();
    const form = event.currentTarget;
    const nextErrors: DisplayErrors = {};
    for (const field of ["fullName", "email", "message", "consent"] as const) {
      const control = form.elements.namedItem(field);
      if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
        const error = errorFor(field, control);
        if (error) nextErrors[field] = error;
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { focusFirstError(form, nextErrors); return; }
    const data = new FormData(form);
    const result = await submission.submit({
      fullName: String(data.get("fullName") ?? ""), email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""), message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "yes", website: String(data.get("website") ?? ""),
    });
    if (!result) return;
    if (result.ok) { form.reset(); setErrors({}); }
    else {
      const serverErrors = submission.displayErrors(result.fieldErrors);
      setErrors(serverErrors);
      focusFirstError(form, serverErrors);
    }
  }

  return (
    <form
      method="post"
      action="/api/inquiries/contact"
      aria-labelledby="contact-form-title"
      aria-describedby="contact-required-hint"
      className={styles.form}
      aria-busy={submission.pending}
      noValidate
      onSubmit={handleSubmit}
    >
      <h2 id="contact-form-title" className={styles.heading}>{t("heading")}</h2>
      <p id="contact-required-hint" className={styles.hint}>{t("requiredHint")}</p>
      <InquiryHoneypot kind="contact" />

      <div className={styles.field}>
        <label htmlFor="contact-fullName">{t("fullName")}</label>
        <input {...fieldProps("fullName")} type="text" autoComplete="name" maxLength={inputLimits.fullName} className={styles.input} />
        {fieldError("fullName")}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email">{t("email")}</label>
        <input {...fieldProps("email")} type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={inputLimits.email} className={styles.input} />
        {fieldError("email")}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-phone">{t("phone")}</label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={inputLimits.phone} disabled={submission.pending} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "contact-phone-error" : undefined} className={styles.input} />
        {fieldError("phone")}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">{t("message")}</label>
        <textarea {...fieldProps("message")} rows={4} maxLength={inputLimits.message} className={styles.input} />
        {fieldError("message")}
      </div>

      <div className={styles.field}>
        <label className={styles.consent} htmlFor="contact-consent">
          <input {...fieldProps("consent")} type="checkbox" value="yes" />
          <span>{t("consent")}</span>
        </label>
        {fieldError("consent")}
      </div>

      <Button type="submit" disabled={submission.pending} arrow className={styles.submit}>
        {submission.pending ? status("submitting") : t("submit")}
      </Button>
      <InquiryFeedback feedback={submission.feedback} className={styles.feedback} />
    </form>
  );
}
