import { describe, expect, it } from "vitest";
import { applicationFields, OPEN_ROLE, validateApplication, type ApplicationValues } from "@/website/services/careers/application";
import { applicationContent } from "@/website/services/careers/data/careersData";
import { contactFields, emptyContact, readContact, validateContact } from "@/website/services/contact/contactForm";
import { contactMessageContent } from "@/website/services/contact/data/contactData";
import { enquiryContent } from "@/website/services/enquiry/data/enquiryData";
import { emptyEnquiry, readEnquiry, validateEnquiry } from "@/website/services/enquiry/enquiryForm";

const person = { fullName: "Asha Verma", email: "asha@example.com", phone: "+91 98765 43210" };

describe("contact form", () => {
  it("flags every required field when empty", () => {
    expect(Object.keys(validateContact(emptyContact)).sort()).toEqual([...contactFields].sort());
  });

  it("passes a complete message", () => {
    const values = { ...person, topic: contactMessageContent.topics[0], message: "We need a CRM for our sales team." };
    expect(validateContact(values)).toEqual({});
  });

  it("rejects a topic that isn't in the list", () => {
    const values = { ...person, topic: "Hacking", message: "We need a CRM for our sales team." };
    expect(validateContact(values)).toHaveProperty("topic");
  });

  it("reads and trims submitted form data", () => {
    const form = new FormData();
    form.set("fullName", "  Asha  ");
    form.set("email", " asha@example.com ");
    expect(readContact(form)).toMatchObject({ fullName: "Asha", email: "asha@example.com", phone: "", topic: "", message: "" });
  });
});

describe("demo enquiry form", () => {
  it("starts with the first interest chosen, so only the person's details are missing", () => {
    expect(emptyEnquiry.interest).toBe(enquiryContent.form.interests[0]);
    expect(Object.keys(validateEnquiry(emptyEnquiry)).sort()).toEqual(["email", "fullName", "phone"]);
  });

  it("passes for every listed interest", () => {
    for (const interest of enquiryContent.form.interests) expect(validateEnquiry({ ...person, interest })).toEqual({});
  });

  it("rejects an interest that isn't offered", () => {
    expect(validateEnquiry({ ...person, interest: "Crypto" })).toHaveProperty("interest");
  });

  it("reads submitted form data", () => {
    const form = new FormData();
    for (const [key, value] of Object.entries({ ...person, interest: "SEO" })) form.set(key, ` ${value} `);
    expect(readEnquiry(form)).toEqual({ ...person, interest: "SEO" });
  });
});

describe("careers application", () => {
  const cv = new File([new Uint8Array(1024)], "cv.pdf", { type: "application/pdf" });
  const complete: ApplicationValues = {
    ...person,
    role: OPEN_ROLE,
    experience: applicationContent.experienceOptions[0],
    resume: cv,
    message: "",
  };

  it("passes a complete application (the message is optional)", () => {
    expect(validateApplication(complete)).toEqual({});
  });

  it("flags everything but the message when empty", () => {
    const empty: ApplicationValues = { fullName: "", email: "", phone: "", role: "", experience: "", resume: null, message: "" };
    expect(Object.keys(validateApplication(empty)).sort()).toEqual(applicationFields.filter((field) => field !== "message").sort());
  });

  it("rejects an unknown role and an oversize CV", () => {
    const big = new File([new Uint8Array(5 * 1024 * 1024 + 1)], "cv.pdf", { type: "application/pdf" });
    const errors = validateApplication({ ...complete, role: "astronaut", resume: big });
    expect(Object.keys(errors).sort()).toEqual(["resume", "role"]);
  });
});
