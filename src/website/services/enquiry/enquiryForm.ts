import { enquiryContent } from "@/website/services/enquiry/data/enquiryData";
import { email, firstError, maxLength, minLength, oneOf, phone, required } from "@/website/lib/forms/validators";

export interface EnquiryValues {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
}

export type EnquiryField = keyof EnquiryValues;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

/** Display order, so the first error to focus is the topmost one. */
export const enquiryFields: readonly EnquiryField[] = ["fullName", "email", "phone", "interest"];

/** Same hidden field name as the contact form: people never see or fill it, bots that fill every input do. */
export const HONEYPOT_FIELD = "website";

export const emptyEnquiry: EnquiryValues = { fullName: "", email: "", phone: "", interest: enquiryContent.form.interests[0] };

/** Same messages as the contact form, so the two read alike. Runs in the browser and again on the server. */
export function validateEnquiryField(field: EnquiryField, values: EnquiryValues): string | undefined {
  switch (field) {
    case "fullName":
      return firstError(values.fullName, required("Enter your full name."), minLength(2, "Enter your full name."), maxLength(80, "Keep your name under 80 characters."));
    case "email":
      return firstError(values.email, required("Enter your email address."), email("Enter an email like you@example.com."));
    case "phone":
      return firstError(values.phone, required("Enter your phone number."), phone("Enter a valid phone number, e.g. +91 98765 43210."));
    case "interest":
      return firstError(values.interest, required("Choose what you're interested in."), oneOf(enquiryContent.form.interests, "Choose one of the options."));
  }
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const field of enquiryFields) {
    const message = validateEnquiryField(field, values);
    if (message) errors[field] = message;
  }
  return errors;
}

export function readEnquiry(form: FormData): EnquiryValues {
  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  return { fullName: text("fullName"), email: text("email"), phone: text("phone"), interest: text("interest") };
}

export type EnquiryResult = { status: "success" } | { status: "invalid"; errors: EnquiryErrors } | { status: "error"; message: string };
