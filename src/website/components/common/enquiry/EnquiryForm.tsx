"use client";

import { useRef, useState, type FormEvent } from "react";
import { buttonClassName } from "@/website/components/common/buttons/buttonStyles";
import { Field, FormGrid, TextInput } from "@/website/components/common/forms";
import { ContactIcon } from "@/website/components/contact/ContactIcon";
import { useValidatedForm } from "@/website/lib/forms/useValidatedForm";
import { emptyEnquiry, enquiryFields, HONEYPOT_FIELD, validateEnquiryField, type EnquiryField } from "@/website/services/enquiry/enquiryForm";
import { submitEnquiry } from "@/website/services/enquiry/submitEnquiry";
import type { EnquiryContent } from "@/website/types/enquiry";

type Status = "idle" | "submitting" | "success" | "error";

const fieldId = (field: EnquiryField) => `enquiry-${field}`;
const rise = "motion-safe:animate-[intro-rise_560ms_cubic-bezier(0.22,1,0.36,1)_both]";

function CloseButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="absolute top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-[background-color,rotate] duration-300 hover:rotate-90 hover:bg-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy motion-reduce:transition-none motion-reduce:hover:rotate-0 sm:top-4 sm:right-4"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-[1.6] [stroke-linecap:round]">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  );
}

/**
 * The enquiry form inside the demo dialog. Same inputs, checks and submit rhythm as the contact form; the
 * interest is a radio group drawn as pills, so it works with the keyboard and screen readers as-is.
 */
export function EnquiryForm({ content, onDone }: { content: EnquiryContent; onDone: () => void }) {
  const form = useValidatedForm({ initial: emptyEnquiry, fields: enquiryFields, validateField: validateEnquiryField, fieldId });
  const { values, setValue, visit, errorFor } = form;
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const trapRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const { intro, form: copy, success } = content;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const count = form.validateAll();
    if (count > 0) {
      setNotice(`Please fix ${count} ${count === 1 ? "field" : "fields"} before sending.`);
      return;
    }

    setStatus("submitting");
    setNotice(copy.sending);
    const data = new FormData();
    for (const [key, value] of Object.entries(values)) data.set(key, value);
    data.set(HONEYPOT_FIELD, trapRef.current?.value ?? "");

    try {
      const result = await submitEnquiry(data);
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

  if (status === "success") {
    return (
      <div role="status" className="relative flex min-h-[420px] flex-col items-center justify-center px-6 py-14 text-center sm:px-12">
        <CloseButton label={content.close} onClick={onDone} />
        <span className={`grid size-16 place-items-center rounded-full bg-red-tint text-brand-red ring-8 ring-[color-mix(in_srgb,var(--figma-red-10)_60%,transparent)] motion-safe:animate-[ring-settle_700ms_cubic-bezier(0.22,1,0.36,1)_both]`}>
          <ContactIcon name="check" className="size-8" strokeWidth={2} />
        </span>
        <h2 id="enquiry-title" ref={successRef} tabIndex={-1} className={`mt-7 text-[clamp(26px,2.6vw,34px)]/[1.2] font-normal tracking-[-0.01em] text-ink outline-none ${rise} [animation-delay:80ms]`}>
          {success.title}
        </h2>
        <p className={`mt-3 max-w-[420px] text-[15px]/6 font-light text-muted ${rise} [animation-delay:140ms]`}>
          {success.description}{" "}
          <a href={success.phone.href} className="font-normal whitespace-nowrap text-ink underline decoration-(--figma-red-20) underline-offset-4 hover:decoration-brand-red">
            {success.phone.label}
          </a>
          .
        </p>
        <button type="button" onClick={onDone} className={buttonClassName("primary", `mt-8 min-h-12 ${rise} [animation-delay:200ms]`)}>
          {success.back}
          <ContactIcon name="arrow" className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5 motion-reduce:transition-none" />
        </button>
      </div>
    );
  }

  const busy = status === "submitting";

  return (
    <div className="relative grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <CloseButton label={content.close} onClick={onDone} />

      <aside className="relative overflow-hidden bg-[linear-gradient(160deg,var(--figma-blush),var(--figma-page)_70%)] px-6 pt-8 pb-6 sm:px-9 md:py-11">
        <h2 id="enquiry-title" className="max-w-[300px] pr-10 text-[clamp(24px,2.4vw,32px)]/[1.2] font-normal tracking-[-0.01em] text-ink md:pr-0">
          {intro.title}
        </h2>
        <p className="mt-3 text-[15px]/6 font-light text-muted">{intro.description}</p>
        <ul role="list" className="mt-6 grid gap-3.5 max-md:hidden">
          {intro.points.map((point) => (
            <li key={point} className="flex items-center gap-3 text-[15px]/6 text-ink">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-brand-red shadow-[0_2px_8px_var(--figma-red-10)]">
                <ContactIcon name="check" className="size-3.5" strokeWidth={2.4} />
              </span>
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm/6 font-light text-muted md:absolute md:right-9 md:bottom-10 md:left-9 md:mt-0 md:border-t md:border-(--figma-red-20) md:pt-5">
          {intro.callLabel}{" "}
          <a href={intro.phone.href} className="font-normal whitespace-nowrap text-ink underline decoration-(--figma-red-20) underline-offset-4 transition-colors hover:decoration-brand-red">
            {intro.phone.label}
          </a>
        </p>
      </aside>

      <form noValidate onSubmit={submit} aria-describedby="enquiry-notice" aria-busy={busy || undefined} className="px-6 pt-6 pb-7 sm:px-9 md:pt-11 md:pb-9">
        <h3 className="text-[19px]/7 font-normal text-ink">{copy.title}</h3>
        <fieldset disabled={busy} className="mt-5 min-w-0">
          <legend className="sr-only">{copy.title}</legend>
          <FormGrid>
            <Field label="Full name" id={fieldId("fullName")} error={errorFor("fullName")} required>
              <TextInput name="fullName" autoComplete="name" placeholder="Your name" value={values.fullName} onChange={(event) => setValue("fullName", event.target.value)} onBlur={() => visit("fullName")} className="h-12" />
            </Field>
            <Field label="Email" span="half" id={fieldId("email")} error={errorFor("email")} required>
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
                className="h-12"
              />
            </Field>
            <Field label="Phone" span="half" id={fieldId("phone")} error={errorFor("phone")} required>
              <TextInput name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" value={values.phone} onChange={(event) => setValue("phone", event.target.value)} onBlur={() => visit("phone")} className="h-12" />
            </Field>
          </FormGrid>

          <fieldset className="mt-5" aria-describedby={errorFor("interest") ? fieldId("interest") : undefined}>
            <legend className="mb-2.5 text-[13px]/5 text-ink">{copy.interestLabel}</legend>
            <div className="flex flex-wrap gap-2">
              {copy.interests.map((interest) => (
                <label key={interest} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="interest"
                    value={interest}
                    checked={values.interest === interest}
                    onChange={() => setValue("interest", interest)}
                    className="peer absolute inset-0 cursor-pointer opacity-0"
                  />
                  <span className="inline-flex min-h-10 items-center rounded-pill border border-(--figma-stat-border) bg-white px-4 text-sm text-ink transition-[background-color,border-color,color,scale] duration-200 select-none peer-hover:border-[#9a9a9a] peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy peer-active:scale-[0.97] motion-reduce:transition-none">
                    {interest}
                  </span>
                </label>
              ))}
            </div>
            {errorFor("interest") && (
              <p id={fieldId("interest")} className="mt-2 text-[13px]/5 text-brand-red-text">{errorFor("interest")}</p>
            )}
          </fieldset>

          {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Leave this empty
              <input ref={trapRef} type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </div>
        </fieldset>

        <button type="submit" aria-disabled={busy || undefined} className={buttonClassName("primary", "mt-7 min-h-12 w-full aria-disabled:cursor-progress aria-disabled:opacity-80")}>
          {busy ? copy.sending : copy.submit}
          {busy ? (
            <span aria-hidden="true" className="size-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : (
            <ContactIcon name="arrow" className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5 motion-reduce:transition-none" />
          )}
        </button>
        <p id="enquiry-notice" role={status === "error" ? "alert" : "status"} className={status === "error" ? "mt-3 text-[13px]/5 text-brand-red-text" : "sr-only"}>
          {notice}
        </p>
        <p className="mt-4 text-center text-[13px]/5 font-light text-muted">
          {copy.consent.before}{" "}
          <a href={copy.consent.link.href} className="text-ink underline decoration-(--figma-red-20) underline-offset-4 hover:decoration-brand-red">
            {copy.consent.link.label}
          </a>
          .
        </p>
      </form>
    </div>
  );
}
