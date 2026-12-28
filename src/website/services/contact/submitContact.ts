"use server";

import { postToWebhook } from "@/website/lib/forms/postToWebhook";
import { HONEYPOT_FIELD, readContact, validateContact, type ContactResult } from "@/website/services/contact/contactForm";

/** Checks the message again on the server (browser checks can be skipped), then sends it to CONTACT_WEBHOOK_URL. */
export async function submitContact(form: FormData): Promise<ContactResult> {
  // A filled honeypot means a bot: report success so it learns nothing, and send nothing.
  const trap = form.get(HONEYPOT_FIELD);
  if (typeof trap === "string" && trap.trim() !== "") return { status: "success" };

  const values = readContact(form);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const body = new FormData();
  for (const [key, value] of Object.entries(values)) body.set(key, value);
  body.set("submittedAt", new Date().toISOString());

  const delivered = await postToWebhook({ envVar: "CONTACT_WEBHOOK_URL", scope: "contact", body, devSummary: { ...values } });
  return delivered
    ? { status: "success" }
    : { status: "error", message: "We couldn't send your message just now. Please try again in a moment, or email us directly." };
}
