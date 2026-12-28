"use client";

import { useRef, useState, type FormEvent } from "react";
import { ContactIcon } from "@/website/components/contact/ContactIcon";
import { buttonClassName } from "@/website/components/common/buttons/buttonStyles";
import { Field, FormGrid, Select, TextArea, TextInput } from "@/website/components/common/forms";
import { useValidatedForm } from "@/website/lib/forms/useValidatedForm";
import {
  CONTACT_MESSAGE_LIMIT,
  contactFields,
  emptyContact,
  HONEYPOT_FIELD,
  validateContactField,
  type ContactField,
} from "@/website/services/contact/contactForm";
import { submitContact } from "@/website/services/contact/submitContact";
import type { ContactMessageContent } from "@/website/types/contact";

type Status = "idle" | "submitting" | "success" | "error";

export const contactFieldId = (field: ContactField) => `contact-${field}`;

/**
 * The contact form. Same inputs and validation rhythm as the careers form: checked when you leave a field,
 * live once visited, first problem focused on submit, and every check repeated on the server.
 */
export function ContactForm({ content }: { content: ContactMessageContent }) {
  const form = useValidatedForm({ initial: emptyContact, fields: contactFields, validateField: validateContactField, fieldId: contactFieldId });
  const { values, setValue, visit, errorFor } = form;
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const trapRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const topicOptions = content.topics.map((topic) => ({ value: topic, label: topic }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const count = form.validateAll();
    if (count > 0) {
      setNotice(`Please fix ${count} ${count === 1 ? "field" : "fields"} before sending.`);
      return;
    }

    setStatus("submitting");
    setNotice("Sending your message…");
    const data = new FormData();
    for (const [key, value] of Object.entries(values)) data.set(key, value);
    data.set(HONEYPOT_FIELD, trapRef.current?.value ?? "");

    try {
      const result = await submitContact(data);
      if (result.status === "success") {
        setStatus("success");
        setNotice("");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      setStatus("error");
      if (result.status === "invalid") {
        form.applyErrors(result.errors);
        setNotice("Some details need another look.");
      } else {
        setNotice(result.message);
      }
    } catch {
      setStatus("error");
      setNotice("We couldn't reach the server. Check your connection and try again.");
    }
  }

  function again() {
    form.reset();
    setStatus("idle");
    setNotice("");
    requestAnimationFrame(() => document.getElementById(contactFieldId("fullName"))?.focus());
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[380px] flex-col items-start justify-center motion-safe:animate-[intro-rise_600ms_cubic-bezier(0.22,1,0.36,1)_both]" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-red-tint text-brand-red">
          <ContactIcon name="check" className="size-7" strokeWidth={2} />
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-6 text-[clamp(24px,2.4vw,32px)]/[1.2] font-normal tracking-[-0.01em] text-ink outline-none">
          {content.success.title}
        </h3>
        <p className="mt-3 max-w-[460px] text-[15px]/6 font-light text-muted">{content.success.description}</p>
        <button type="button" onClick={again} className={buttonClassName("outline", "mt-8")}>
          {content.success.again}
        </button>
      </div>
    );
  }

  const busy = status === "submitting";

  return (
    <form noValidate onSubmit={submit} aria-describedby="contact-notice" aria-busy={busy || undefined}>
      <fieldset disabled={busy} className="min-w-0">
        <legend className="sr-only">Your message</legend>
        <FormGrid>
          <Field label="Full name" id={contactFieldId("fullName")} error={errorFor("fullName")} required>
            <TextInput name="fullName" autoComplete="name" placeholder="Your name" value={values.fullName} onChange={(event) => setValue("fullName", event.target.value)} onBlur={() => visit("fullName")} />
          </Field>
          <Field label="Email" span="half" id={contactFieldId("email")} error={errorFor("email")} required>
            <TextInput
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@example.com"
              value={values.email}
              onChange={(event) => setValue("email", event.target.value)}
              onBlur={() => visit("email")}
            />
          </Field>
          <Field label="Phone" span="half" id={contactFieldId("phone")} error={errorFor("phone")} required>
            <TextInput name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" value={values.phone} onChange={(event) => setValue("phone", event.target.value)} onBlur={() => visit("phone")} />
          </Field>
          <Field label="What can we help with?" id={contactFieldId("topic")} error={errorFor("topic")} required>
            <Select
              name="topic"
              placeholder="Lead management, website, support…"
              options={topicOptions}
              value={values.topic}
              onChange={(event) => setValue("topic", event.target.value)}
              onBlur={() => visit("topic")}
            />
          </Field>
          <Field
            label="Message"
            id={contactFieldId("message")}
            error={errorFor("message")}
            required
            hint={values.message.length > CONTACT_MESSAGE_LIMIT * 0.8 ? `${values.message.length} of ${CONTACT_MESSAGE_LIMIT} characters` : undefined}
          >
            <TextArea name="message" placeholder="Tell us a little about what you need" value={values.message} onChange={(event) => setValue("message", event.target.value)} onBlur={() => visit("message")} />
          </Field>
        </FormGrid>

        {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Leave this empty
            <input ref={trapRef} type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
      </fieldset>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" aria-disabled={busy || undefined} className={buttonClassName("primary", "min-h-12 aria-disabled:cursor-progress aria-disabled:opacity-80")}>
          {busy ? "Sending…" : content.submit}
          {busy ? (
            <span aria-hidden="true" className="size-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : (
            <ContactIcon name="arrow" className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5 motion-reduce:transition-none" />
          )}
        </button>
        <p id="contact-notice" role={status === "error" ? "alert" : "status"} className={status === "error" ? "text-[13px]/5 text-brand-red-text" : "sr-only"}>
          {notice}
        </p>
      </div>
    </form>
  );
}
