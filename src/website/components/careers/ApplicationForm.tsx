"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { CareersIcon } from "@/website/components/careers/CareersIcon";
import { applicationFieldId, useRoleSelection } from "@/website/components/careers/RoleSelection";
import { buttonClassName } from "@/website/components/common/buttons/buttonStyles";
import { Field, FileDrop, FormGrid, Select, TextArea, TextInput } from "@/website/components/common/forms";
import {
  applicationFields,
  MESSAGE_LIMIT,
  OPEN_ROLE,
  resumeRules,
  validateApplication,
  validateField,
  type ApplicationErrors,
  type ApplicationField,
  type ApplicationValues,
} from "@/website/services/careers/application";
import { submitApplication } from "@/website/services/careers/submitApplication";
import type { ApplicationContent, OpenRole } from "@/website/types/careers";

type TextField = Exclude<ApplicationField, "resume" | "role">;
type Status = "idle" | "submitting" | "success" | "error";

const empty = { fullName: "", email: "", phone: "", experience: "", message: "" } satisfies Record<TextField, string>;

interface ApplicationFormProps {
  content: ApplicationContent;
  roles: readonly OpenRole[];
}

/**
 * The job application. Fields are checked when you leave them and again on submit, with the first problem
 * focused; the server repeats every check. The CV can be dropped or browsed, and a PDF shows a live preview.
 */
export function ApplicationForm({ content, roles }: ApplicationFormProps) {
  const { role, setRole } = useRoleSelection();
  const [text, setText] = useState<Record<TextField, string>>(empty);
  const [resume, setResume] = useState<File | null>(null);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [touched, setTouched] = useState<ReadonlySet<ApplicationField>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const values: ApplicationValues = { ...text, role, resume };
  const roleOptions = [...roles.map((item) => ({ value: item.id, label: item.title })), { value: OPEN_ROLE, label: content.openRoleLabel }];
  const experienceOptions = content.experienceOptions.map((option) => ({ value: option, label: option }));

  /** Re-checks a field once it has been visited (or the form submitted), so errors clear as you fix them. */
  function check(field: ApplicationField, next: ApplicationValues, force = false) {
    if (!force && !submitted && !touched.has(field)) return;
    setErrors((current) => ({ ...current, [field]: validateField(field, next) }));
  }

  function visit(field: ApplicationField) {
    setTouched((current) => new Set(current).add(field));
    check(field, values, true);
  }

  function changeText(field: TextField) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const next = { ...text, [field]: event.target.value };
      setText(next);
      check(field, { ...values, ...next });
    };
  }

  function changeResume(file: File | null) {
    // A file is a deliberate act: check it at once, not on blur. A file that fails is not kept, only its reason.
    const problem = file ? validateField("resume", { ...values, resume: file }) : undefined;
    setResume(problem ? null : file);
    setTouched((current) => new Set(current).add("resume"));
    setErrors((current) => ({ ...current, resume: problem && file ? `${file.name}: ${problem}` : undefined }));
  }

  function focusFirst(found: ApplicationErrors) {
    const field = applicationFields.find((name) => found[name]);
    if (!field) return;
    const control = document.getElementById(applicationFieldId(field));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    control?.closest("[data-field]")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    control?.focus({ preventScroll: true });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    setSubmitted(true);
    const found = validateApplication(values);
    setErrors(found);
    const count = Object.keys(found).length;
    if (count > 0) {
      setNotice(`Please fix ${count} ${count === 1 ? "field" : "fields"} before sending.`);
      focusFirst(found);
      return;
    }

    setStatus("submitting");
    setNotice("Sending your application…");
    const form = new FormData();
    for (const [key, value] of Object.entries(text)) form.set(key, value);
    form.set("role", role);
    if (resume) form.set("resume", resume, resume.name);

    try {
      const result = await submitApplication(form);
      if (result.status === "success") {
        setStatus("success");
        setNotice("");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      setStatus("error");
      if (result.status === "invalid") {
        setErrors(result.errors);
        setNotice("Some details need another look.");
        focusFirst(result.errors);
      } else {
        setNotice(result.message);
      }
    } catch {
      setStatus("error");
      setNotice("We couldn't reach the server. Check your connection and try again.");
    }
  }

  function reset() {
    setText(empty);
    setResume(null);
    setRole("");
    setErrors({});
    setTouched(new Set());
    setSubmitted(false);
    setStatus("idle");
    setNotice("");
    requestAnimationFrame(() => document.getElementById(applicationFieldId("fullName"))?.focus());
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center motion-safe:animate-[intro-rise_600ms_cubic-bezier(0.22,1,0.36,1)_both]" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-red-tint text-brand-red">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-none stroke-current stroke-2">
            <path d="M5 12.5 10 17.5 19.5 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-6 text-[clamp(24px,2.4vw,32px)]/[1.2] font-normal tracking-[-0.01em] text-ink outline-none">
          {content.success.title}
        </h3>
        <p className="mt-3 max-w-[460px] text-[15px]/6 font-light text-muted">{content.success.description}</p>
        <button type="button" onClick={reset} className={buttonClassName("outline", "mt-8")}>
          {content.success.again}
        </button>
      </div>
    );
  }

  const busy = status === "submitting";
  const showError = (field: ApplicationField) => ((submitted || touched.has(field)) ? errors[field] : undefined);

  return (
    <form ref={formRef} noValidate onSubmit={submit} aria-describedby="application-notice" aria-busy={busy || undefined}>
      <fieldset disabled={busy} className="min-w-0">
        <legend className="sr-only">Your application</legend>
        <FormGrid>
          <Field label="Full name" id={applicationFieldId("fullName")} error={showError("fullName")} required>
            <TextInput name="fullName" autoComplete="name" placeholder="Your name" value={text.fullName} onChange={changeText("fullName")} onBlur={() => visit("fullName")} />
          </Field>
          <Field label="Email" span="half" id={applicationFieldId("email")} error={showError("email")} required>
            <TextInput
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@example.com"
              value={text.email}
              onChange={changeText("email")}
              onBlur={() => visit("email")}
            />
          </Field>
          <Field label="Phone" span="half" id={applicationFieldId("phone")} error={showError("phone")} required>
            <TextInput name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" value={text.phone} onChange={changeText("phone")} onBlur={() => visit("phone")} />
          </Field>
          <Field label="Role you're interested in" span="half" id={applicationFieldId("role")} error={showError("role")} required>
            <Select
              name="role"
              placeholder="Choose a role"
              options={roleOptions}
              value={role}
              onChange={(event) => {
                setRole(event.target.value);
                check("role", { ...values, role: event.target.value });
              }}
              onBlur={() => visit("role")}
            />
          </Field>
          <Field label="Experience" span="half" id={applicationFieldId("experience")} error={showError("experience")} required>
            <Select name="experience" placeholder="Choose years" options={experienceOptions} value={text.experience} onChange={changeText("experience")} onBlur={() => visit("experience")} />
          </Field>
          <Field label="Resume" id={applicationFieldId("resume")} error={showError("resume")} required>
            <FileDrop
              name="resume"
              accept={resumeRules.extensions}
              value={resume}
              onChange={changeResume}
              title="Drop your CV here or browse"
              hint="PDF or Word, up to 5 MB"
            />
          </Field>
          <Field
            label="Anything you want us to know"
            labelSuffix="(optional)"
            id={applicationFieldId("message")}
            error={showError("message")}
            hint={text.message.length > MESSAGE_LIMIT * 0.8 ? `${text.message.length} of ${MESSAGE_LIMIT} characters` : undefined}
          >
            <TextArea name="message" placeholder="A line about you, your portfolio link…" value={text.message} onChange={changeText("message")} onBlur={() => visit("message")} />
          </Field>
        </FormGrid>
      </fieldset>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" aria-disabled={busy || undefined} className={buttonClassName("primary", "min-h-12 aria-disabled:cursor-progress aria-disabled:opacity-80")}>
          {busy ? "Sending…" : "Send application"}
          {busy ? (
            <span aria-hidden="true" className="size-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : (
            <CareersIcon name="arrow" className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5 motion-reduce:transition-none" />
          )}
        </button>
        <p
          id="application-notice"
          role={status === "error" ? "alert" : "status"}
          className={status === "error" ? "text-[13px]/5 text-brand-red-text" : "sr-only"}
        >
          {notice}
        </p>
      </div>
    </form>
  );
}
