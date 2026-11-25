"use client";

import { useState, type ChangeEvent, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { InquiryFeedback, InquiryHoneypot } from "@/components/forms/inquiry-controls";
import { focusFirstError, useInquirySubmission, type DisplayErrors } from "@/components/forms/use-inquiry-submission";
import { equipmentOptions, productTypes, type InquiryField } from "@/lib/inquiries/contracts";
import styles from "../quote.module.css";

type RequiredField = "fullName" | "email" | "privacy";
type Errors = DisplayErrors;

function FormSection({ number, title, description, children }: {
  number: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`quote-section-${number}`} className={styles.section}>
      <header className={styles.sectionHeading}>
        <span className={styles.number} aria-hidden="true">{number}</span>
        <h2 id={`quote-section-${number}`}>{title}</h2>
        <p>{description}</p>
      </header>
      <div className={styles.fields}>{children}</div>
    </section>
  );
}

export function QuoteForm({ initialModel, privacyHref }: { initialModel: string; privacyHref: string }) {
  const t = useTranslations("QuoteForm");
  const status = useTranslations("InquiryForm");
  const submission = useInquirySubmission("quote");
  const [errors, setErrors] = useState<Errors>({});

  function errorFor(field: RequiredField, control: HTMLInputElement): string {
    if (field === "privacy") return control.checked ? "" : t("errors.privacy");
    if (!control.value.trim()) return t(`errors.${field}`);
    if (field === "email" && control.validity.typeMismatch) return t("errors.emailInvalid");
    if (control.value.length > control.maxLength) return t("errors.tooLong", { max: control.maxLength });
    return "";
  }

  function validateField(field: RequiredField, control: HTMLInputElement) {
    setErrors((previous) => ({ ...previous, [field]: errorFor(field, control) }));
  }

  function requiredProps(field: RequiredField) {
    return {
      id: `quote-${field}`,
      name: field,
      required: true,
      disabled: submission.pending,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `quote-${field}-error` : undefined,
      onBlur: (event: FocusEvent<HTMLInputElement>) => validateField(field, event.currentTarget),
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        if (errors[field] || field === "privacy") validateField(field, event.currentTarget);
      },
    };
  }

  function fieldError(field: InquiryField) {
    return errors[field] ? (
      <p id={`quote-${field}-error`} className={styles.error} role="status">{errors[field]}</p>
    ) : null;
  }

  function fieldState(field: InquiryField, hint?: string) {
    return {
      disabled: submission.pending,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": [hint, errors[field] ? `quote-${field}-error` : undefined].filter(Boolean).join(" ") || undefined,
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submission.pending) return;
    submission.clearFeedback();
    const form = event.currentTarget;
    const nextErrors: Errors = {};
    for (const field of ["fullName", "email", "privacy"] as const) {
      const control = form.elements.namedItem(field);
      if (control instanceof HTMLInputElement) {
        const error = errorFor(field, control);
        if (error) nextErrors[field] = error;
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { focusFirstError(form, nextErrors); return; }
    const data = new FormData(form);
    const result = await submission.submit({
      productType: String(data.get("productType") ?? ""), model: String(data.get("model") ?? ""),
      dimensions: String(data.get("dimensions") ?? ""), equipment: data.getAll("equipment").map(String),
      concept: String(data.get("concept") ?? ""), region: String(data.get("region") ?? ""),
      comments: String(data.get("comments") ?? ""), fullName: String(data.get("fullName") ?? ""),
      email: String(data.get("email") ?? ""), phone: String(data.get("phone") ?? ""),
      company: String(data.get("company") ?? ""), privacy: data.get("privacy") === "acknowledged",
      website: String(data.get("website") ?? ""),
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
      action="/api/inquiries/quote"
      aria-labelledby="quote-title"
      aria-describedby="quote-required-hint quote-submission-note"
      className={styles.form}
      aria-busy={submission.pending}
      noValidate
      onSubmit={handleSubmit}
    >
      <p id="quote-required-hint" className={styles.requiredHint}>{t("requiredHint")}</p>
      <InquiryHoneypot kind="quote" />

      <FormSection number="01" title={t("sections.solution.heading")} description={t("sections.solution.description")}>
        <fieldset className={styles.choiceGroup} {...fieldState("productType")}>
          <legend>{t("productType.label")}</legend>
          <div className={styles.productTypes}>
            {productTypes.map((type) => (
              <label key={type} className={styles.productOption}>
                <input type="radio" name="productType" value={type} defaultChecked={type === "unsure"} />
                <span>{t(`productType.${type}`)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {fieldError("productType")}
        <div className={styles.field}>
          <label htmlFor="quote-model">{t("fields.model")}</label>
          <input id="quote-model" name="model" type="text" maxLength={100} defaultValue={initialModel} className={styles.input} {...fieldState("model", "quote-model-hint")} />
          <p id="quote-model-hint" className={styles.hint}>{t("helpers.model")}</p>
          {fieldError("model")}
        </div>
      </FormSection>

      <FormSection number="02" title={t("sections.requirements.heading")} description={t("sections.requirements.description")}>
        <div className={styles.field}>
          <label htmlFor="quote-dimensions">{t("fields.dimensions")}</label>
          <input id="quote-dimensions" name="dimensions" type="text" maxLength={120} className={styles.input} {...fieldState("dimensions", "quote-dimensions-hint")} />
          <p id="quote-dimensions-hint" className={styles.hint}>{t("helpers.dimensions")}</p>
          {fieldError("dimensions")}
        </div>
        <fieldset className={styles.choiceGroup} {...fieldState("equipment", "quote-equipment-hint")}>
          <legend>{t("equipment.label")}</legend>
          <p id="quote-equipment-hint" className={styles.equipmentHint}>{t("equipment.hint")}</p>
          <div className={styles.equipment}>
            {equipmentOptions.map((option) => (
              <label key={option} className={styles.checkOption}>
                <input type="checkbox" name="equipment" value={option} />
                <span>{t(`equipment.${option}`)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {fieldError("equipment")}
        <div className={styles.field}>
          <label htmlFor="quote-concept">{t("fields.concept")}</label>
          <textarea id="quote-concept" name="concept" rows={4} maxLength={3000} className={styles.input} {...fieldState("concept", "quote-concept-hint")} />
          <p id="quote-concept-hint" className={styles.hint}>{t("helpers.concept")}</p>
          {fieldError("concept")}
        </div>
      </FormSection>

      <FormSection number="03" title={t("sections.project.heading")} description={t("sections.project.description")}>
        <div className={styles.field}>
          <label htmlFor="quote-region">{t("fields.region")}</label>
          <input id="quote-region" name="region" type="text" autoComplete="address-level2" maxLength={160} className={styles.input} {...fieldState("region")} />
          {fieldError("region")}
        </div>
        <div className={styles.field}>
          <label htmlFor="quote-comments">{t("fields.comments")}</label>
          <textarea id="quote-comments" name="comments" rows={4} maxLength={3000} className={styles.input} {...fieldState("comments")} />
          {fieldError("comments")}
        </div>
      </FormSection>

      <FormSection number="04" title={t("sections.contact.heading")} description={t("sections.contact.description")}>
        <div className={styles.contactGrid}>
          <div className={styles.field}>
            <label htmlFor="quote-fullName">{t("fields.fullName")} <span className={styles.required}>{t("required")}</span></label>
            <input {...requiredProps("fullName")} type="text" autoComplete="name" maxLength={120} className={styles.input} />
            {fieldError("fullName")}
          </div>
          <div className={styles.field}>
            <label htmlFor="quote-email">{t("fields.email")} <span className={styles.required}>{t("required")}</span></label>
            <input {...requiredProps("email")} type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={254} className={styles.input} />
            {fieldError("email")}
          </div>
          <div className={styles.field}>
            <label htmlFor="quote-phone">{t("fields.phone")}</label>
            <input id="quote-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={styles.input} {...fieldState("phone")} />
            {fieldError("phone")}
          </div>
          <div className={styles.field}>
            <label htmlFor="quote-company">{t("fields.company")}</label>
            <input id="quote-company" name="company" type="text" autoComplete="organization" maxLength={160} className={styles.input} {...fieldState("company")} />
            {fieldError("company")}
          </div>
        </div>
        <div>
          <div className={styles.acknowledgement}>
            <input {...requiredProps("privacy")} type="checkbox" value="acknowledged" />
            <div>
              <label htmlFor="quote-privacy">{t("privacy.acknowledgement")}</label>
              <a href={privacyHref} target="_blank" rel="noopener noreferrer">
                {t("privacy.link")}<span className="sr-only"> {t("privacy.newTab")}</span>
              </a>
            </div>
          </div>
          {fieldError("privacy")}
        </div>
      </FormSection>

      <div className={styles.submission}>
        <Button type="submit" disabled={submission.pending} arrow aria-describedby="quote-submission-note" className={styles.submit}>
          {submission.pending ? status("submitting") : t("submit")}
        </Button>
        <div className={styles.submissionMessage}>
          <p id="quote-submission-note" className={styles.submissionNote}>{t("submissionNote")}</p>
          <InquiryFeedback feedback={submission.feedback} className={styles.feedback} />
          <a href="mailto:post@norvogn.no" className={styles.emailLink}>{t("emailAlternative")} <span>post@norvogn.no</span></a>
        </div>
      </div>
    </form>
  );
}
