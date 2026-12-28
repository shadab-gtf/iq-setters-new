import "server-only";

import { postToWebhook } from "@/website/lib/forms/postToWebhook";
import { OPEN_ROLE, type ApplicationValues } from "@/website/services/careers/application";
import { rolesContent } from "@/website/services/careers/data/careersData";

/** Sends a checked application, CV attached, to CAREERS_WEBHOOK_URL (an ATS inbox, automation or your API). */
export async function deliverApplication(values: ApplicationValues): Promise<boolean> {
  const roleTitle = values.role === OPEN_ROLE ? "Open application" : (rolesContent.roles.find((role) => role.id === values.role)?.title ?? values.role);

  const body = new FormData();
  body.set("fullName", values.fullName);
  body.set("email", values.email);
  body.set("phone", values.phone);
  body.set("role", values.role);
  body.set("roleTitle", roleTitle);
  body.set("experience", values.experience);
  body.set("message", values.message);
  if (values.resume) body.set("resume", values.resume, values.resume.name);

  return postToWebhook({
    envVar: "CAREERS_WEBHOOK_URL",
    scope: "careers",
    body,
    devSummary: {
      ...values,
      roleTitle,
      resume: values.resume && { name: values.resume.name, size: values.resume.size, type: values.resume.type },
    },
  });
}
