"use server";

import { readApplication, validateApplication, type ApplicationResult } from "@/website/services/careers/application";
import { deliverApplication } from "@/website/services/careers/deliverApplication";

/** Checks the application again on the server (the browser's checks can be skipped), then delivers it. */
export async function submitApplication(form: FormData): Promise<ApplicationResult> {
  const values = readApplication(form);
  const errors = validateApplication(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const delivered = await deliverApplication(values);
  return delivered
    ? { status: "success" }
    : { status: "error", message: "We couldn't send your application just now. Please try again in a moment, or call us." };
}
