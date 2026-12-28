import { applicationContent, rolesContent } from "@/website/services/careers/data/careersData";
import { email, file, firstError, maxLength, minLength, oneOf, phone, required, type FileRules } from "@/website/lib/forms/validators";

/** The role select value for an application without a listed role. */
export const OPEN_ROLE = "open-application";

export interface ApplicationValues {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  experience: string;
  resume: File | null;
  message: string;
}

export type ApplicationField = keyof ApplicationValues;
export type ApplicationErrors = Partial<Record<ApplicationField, string>>;

/** Display order, so the first error to focus is the topmost one. */
export const applicationFields: readonly ApplicationField[] = ["fullName", "email", "phone", "role", "experience", "resume", "message"];

export const resumeRules: FileRules = {
  extensions: [".pdf", ".doc", ".docx"],
  mimeTypes: ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  maxBytes: 5 * 1024 * 1024,
  messages: {
    required: "Attach your CV so we can review your application.",
    type: "Upload your CV as a PDF or Word file.",
    size: "Your CV must be 5 MB or smaller.",
  },
};

export const MESSAGE_LIMIT = 1000;

const roleValues = [...rolesContent.roles.map((role) => role.id), OPEN_ROLE];

/** Checks one field. Used on blur and change in the browser, and for every field on the server. */
export function validateField(field: ApplicationField, values: ApplicationValues): string | undefined {
  switch (field) {
    case "fullName":
      return firstError(values.fullName, required("Enter your full name."), minLength(2, "Enter your full name."), maxLength(80, "Keep your name under 80 characters."));
    case "email":
      return firstError(values.email, required("Enter your email address."), email("Enter an email like you@example.com."));
    case "phone":
      return firstError(values.phone, required("Enter your phone number."), phone("Enter a valid phone number, e.g. +91 98765 43210."));
    case "role":
      return firstError(values.role, required("Choose the role you're applying for."), oneOf(roleValues, "Choose a role from the list."));
    case "experience":
      return firstError(values.experience, required("Choose your years of experience."), oneOf(applicationContent.experienceOptions, "Choose an option from the list."));
    case "resume":
      return file(resumeRules)(values.resume);
    case "message":
      return maxLength(MESSAGE_LIMIT, `Keep this under ${MESSAGE_LIMIT} characters.`)(values.message);
  }
}

export function validateApplication(values: ApplicationValues): ApplicationErrors {
  const errors: ApplicationErrors = {};
  for (const field of applicationFields) {
    const message = validateField(field, values);
    if (message) errors[field] = message;
  }
  return errors;
}

export function readApplication(form: FormData): ApplicationValues {
  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const resume = form.get("resume");
  return {
    fullName: text("fullName"),
    email: text("email"),
    phone: text("phone"),
    role: text("role"),
    experience: text("experience"),
    resume: resume instanceof File && resume.size > 0 ? resume : null,
    message: text("message"),
  };
}

export type ApplicationResult = { status: "success" } | { status: "invalid"; errors: ApplicationErrors } | { status: "error"; message: string };
