"use server";

import { postToWebhook } from "@/website/lib/forms/postToWebhook";
import { HONEYPOT_FIELD, readEnquiry, validateEnquiry, type EnquiryResult } from "@/website/services/enquiry/enquiryForm";

/**
 * Checks the demo enquiry again on the server, then sends it to the same inbox as the contact form
 * (CONTACT_WEBHOOK_URL), marked `source: demo-enquiry` so the two can be told apart.
 */
export async function submitEnquiry(form: FormData): Promise<EnquiryResult> {
  const trap = form.get(HONEYPOT_FIELD);
  if (typeof trap === "string" && trap.trim() !== "") return { status: "success" };

  const values = readEnquiry(form);
  const errors = validateEnquiry(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const body = new FormData();
  for (const [key, value] of Object.entries(values)) body.set(key, value);
  body.set("source", "demo-enquiry");
  body.set("submittedAt", new Date().toISOString());

  const delivered = await postToWebhook({ envVar: "CONTACT_WEBHOOK_URL", scope: "enquiry", body, devSummary: { ...values } });
  return delivered
    ? { status: "success" }
    : { status: "error", message: "We couldn't send your enquiry just now. Please try again, or call us on +91 89294 06040." };
}
