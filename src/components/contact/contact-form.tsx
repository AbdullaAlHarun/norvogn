"use client";

import { useState, type ChangeEvent, type FocusEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import styles from "./contact-form.module.css";

type RequiredField = "fullName" | "email" | "message" | "consent";
type FormControl = HTMLInputElement | HTMLTextAreaElement;

export function ContactForm() {
  const t = useTranslations("ContactForm");
  const [errors, setErrors] = useState<Partial<Record<RequiredField, string>>>({});

  function validateField(field: RequiredField, control: FormControl) {
    let error = "";

    if (field === "consent") {
      if (!(control as HTMLInputElement).checked) error = t("errors.consent");
    } else if (!control.value.trim()) {
      error = t(`errors.${field}`);
    } else if (field === "email" && control.validity.typeMismatch) {
      error = t("errors.emailInvalid");
    }

    setErrors((previous) => ({ ...previous, [field]: error }));
  }

  function fieldProps(field: RequiredField) {
    return {
      id: `contact-${field}`,
      name: field,
      required: true,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
      onBlur: (event: FocusEvent<FormControl>) => validateField(field, event.currentTarget),
      onChange: (event: ChangeEvent<FormControl>) => {
        if (errors[field] || field === "consent") validateField(field, event.currentTarget);
      },
    };
  }

  function fieldError(field: RequiredField) {
    return errors[field] ? (
      <p id={`contact-${field}-error`} className={styles.error} role="status">
        {errors[field]}
      </p>
    ) : null;
  }

  return (
    <form
      aria-labelledby="contact-form-title"
      aria-describedby="contact-required-hint"
      className={styles.form}
      noValidate
      // Named fields can be read with FormData when the endpoint is implemented.
      onSubmit={(event) => event.preventDefault()}
    >
      <h2 id="contact-form-title" className={styles.heading}>{t("heading")}</h2>
      <p id="contact-required-hint" className={styles.hint}>{t("requiredHint")}</p>

      <div className={styles.field}>
        <label htmlFor="contact-fullName">{t("fullName")}</label>
        <input {...fieldProps("fullName")} type="text" autoComplete="name" className={styles.input} />
        {fieldError("fullName")}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email">{t("email")}</label>
        <input {...fieldProps("email")} type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} className={styles.input} />
        {fieldError("email")}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-phone">{t("phone")}</label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" className={styles.input} />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">{t("message")}</label>
        <textarea {...fieldProps("message")} rows={4} className={styles.input} />
        {fieldError("message")}
      </div>

      <div className={styles.field}>
        <label className={styles.consent} htmlFor="contact-consent">
          <input {...fieldProps("consent")} type="checkbox" value="yes" />
          <span>{t("consent")}</span>
        </label>
        {fieldError("consent")}
      </div>

      <Button type="submit" disabled arrow className={styles.submit}>
        {t("submit")}
      </Button>
    </form>
  );
}
