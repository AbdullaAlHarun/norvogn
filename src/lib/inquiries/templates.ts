import "server-only";
import nb from "../../../messages/nb.json";
import en from "../../../messages/en.json";
import { equipmentOptions } from "./contracts";
import type { ValidatedInquiry } from "./validation";

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

type Section = { heading: string; fields: [string, string][] };

export function renderInquiryEmail(inquiry: ValidatedInquiry) {
  const { data } = inquiry;
  const messages = data.locale === "nb" ? nb : en;
  const copy = messages.InquiryEmail;
  const q = messages.QuoteForm;
  const c = messages.ContactForm;
  const subject = inquiry.kind === "contact" ? copy.contactSubject : copy.quoteSubject;
  const reference: [string, string] = [copy.reference, data.submissionId];
  let sections: Section[];

  if (inquiry.kind === "contact") {
    sections = [{ heading: copy.contactHeading, fields: [
      reference, [c.fullName, data.fullName], [c.email, data.email],
      [q.fields.phone, data.phone], [c.message, inquiry.data.message],
      [copy.consent, copy.acknowledged],
    ] }];
  } else {
    const quote = inquiry.data;
    sections = [
      { heading: q.sections.solution.heading, fields: [
        reference, [q.productType.label, q.productType[quote.productType]], [q.fields.model, quote.model],
      ] },
      { heading: q.sections.requirements.heading, fields: [
        [q.fields.dimensions, quote.dimensions],
        [q.equipment.label, equipmentOptions.filter((option) => quote.equipment.includes(option)).map((option) => q.equipment[option]).join(", ")],
        [q.fields.concept, quote.concept],
      ] },
      { heading: q.sections.project.heading, fields: [[q.fields.region, quote.region], [q.fields.comments, quote.comments]] },
      { heading: q.sections.contact.heading, fields: [
        [q.fields.fullName, quote.fullName], [q.fields.email, quote.email],
        [q.fields.phone, quote.phone], [q.fields.company, quote.company],
        [copy.privacy, copy.acknowledged],
      ] },
    ];
  }

  const text = [subject, ...sections.map((section) => [
    section.heading, ...section.fields.map(([label, value]) => `${label}: ${value || copy.notProvided}`),
  ].join("\n")), copy.footer].join("\n\n");
  const body = sections.map((section) => `<h2 style="margin:28px 0 12px;font-size:18px;color:#242424">${escapeHtml(section.heading)}</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${section.fields.map(([label, value]) =>
      `<tr><td style="width:32%;vertical-align:top;padding:12px 12px 12px 0;border-bottom:1px solid #DED9D2;font-weight:bold">${escapeHtml(label)}</td><td style="vertical-align:top;padding:12px 0;border-bottom:1px solid #DED9D2;overflow-wrap:anywhere">${escapeHtml(value || copy.notProvided).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`).join("");

  return { subject, text, html: `<!doctype html><html lang="${data.locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
    <body style="margin:0;background:#F7F5F1;color:#242424;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:24px 16px"><table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:680px"><tr><td>
    <p style="margin:0 0 16px;color:#74716D">Norvogn AS</p><h1 style="margin:0;padding-bottom:16px;border-bottom:2px solid #C56D46;font-size:24px">${escapeHtml(subject)}</h1>${body}
    <p style="margin-top:28px;font-size:14px">${escapeHtml(copy.footer)}</p></td></tr></table></td></tr></table></body></html>` };
}
