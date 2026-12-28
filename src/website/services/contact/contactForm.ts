import { contactMessageContent } from "@/website/services/contact/data/contactData";
import { email, firstError, maxLength, minLength, oneOf, phone, required } from "@/website/lib/forms/validators";

export interface ContactValues {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** Display order, so the first error to focus is the topmost one. */
export const contactFields: readonly ContactField[] = ["fullName", "email", "phone", "topic", "message"];

export const CONTACT_MESSAGE_LIMIT = 1000;

/** A hidden field people never see or fill; bots that fill every input give themselves away. */
export const HONEYPOT_FIELD = "website";

export const emptyContact: ContactValues = { fullName: "", email: "", phone: "", topic: "", message: "" };

/** Checks one field. Used on blur and change in the browser, and for every field again on the server. */
export function validateContactField(field: ContactField, values: ContactValues): string | undefined {
  switch (field) {
    case "fullName":
      return firstError(values.fullName, required("Enter your full name."), minLength(2, "Enter your full name."), maxLength(80, "Keep your name under 80 characters."));
    case "email":
      return firstError(values.email, required("Enter your email address."), email("Enter an email like you@example.com."));
    case "phone":
      return firstError(values.phone, required("Enter your phone number."), phone("Enter a valid phone number, e.g. +91 98765 43210."));
    case "topic":
      return firstError(values.topic, required("Choose what we can help with."), oneOf(contactMessageContent.topics, "Choose a topic from the list."));
    case "message":
      return firstError(
        values.message,
        required("Tell us a little about what you need."),
        minLength(10, "Add a few more words so we can help."),
        maxLength(CONTACT_MESSAGE_LIMIT, `Keep this under ${CONTACT_MESSAGE_LIMIT} characters.`),
      );
  }
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of contactFields) {
    const message = validateContactField(field, values);
    if (message) errors[field] = message;
  }
  return errors;
}

export function readContact(form: FormData): ContactValues {
  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  return { fullName: text("fullName"), email: text("email"), phone: text("phone"), topic: text("topic"), message: text("message") };
}

export type ContactResult = { status: "success" } | { status: "invalid"; errors: ContactErrors } | { status: "error"; message: string };
