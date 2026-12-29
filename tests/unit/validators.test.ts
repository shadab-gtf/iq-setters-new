import { describe, expect, it } from "vitest";
import { email, file, firstError, maxLength, minLength, oneOf, phone, required, type FileRules } from "@/website/lib/forms/validators";

describe("text checks", () => {
  it("required rejects empty and whitespace-only values", () => {
    const check = required("Needed");
    expect(check("")).toBe("Needed");
    expect(check("   ")).toBe("Needed");
    expect(check("x")).toBeUndefined();
  });

  it("minLength and maxLength count trimmed characters", () => {
    expect(minLength(2, "short")(" a ")).toBe("short");
    expect(minLength(2, "short")("ab")).toBeUndefined();
    expect(maxLength(3, "long")(" abcd ")).toBe("long");
    expect(maxLength(3, "long")(" abc ")).toBeUndefined();
  });

  it("oneOf accepts only listed values", () => {
    const check = oneOf(["CRM", "SEO"], "pick one");
    expect(check("CRM")).toBeUndefined();
    expect(check("crm")).toBe("pick one");
  });

  it("firstError returns the first failing message, in order", () => {
    expect(firstError("", required("a"), minLength(5, "b"))).toBe("a");
    expect(firstError("abc", required("a"), minLength(5, "b"))).toBe("b");
    expect(firstError("abcdef", required("a"), minLength(5, "b"))).toBeUndefined();
  });
});

describe("email", () => {
  const check = email("bad");
  it.each(["you@example.com", "first.last+tag@sub.domain.in", "  padded@example.org  "])("accepts %s", (value) => {
    expect(check(value)).toBeUndefined();
  });
  it.each(["", "plain", "no@tld", "two@@example.com", "spa ce@example.com", "a@b.c"])("rejects %s", (value) => {
    expect(check(value)).toBe("bad");
  });
});

describe("phone", () => {
  const check = phone("bad");
  it.each(["+91 98765 43210", "9876543210", "(011) 2345-6789", "+44.20.7946.0958"])("accepts %s", (value) => {
    expect(check(value)).toBeUndefined();
  });
  it.each(["", "12345", "+91 98765 abcde", "1234567890123456"])("rejects %s", (value) => {
    expect(check(value)).toBe("bad");
  });
});

describe("file", () => {
  const rules: FileRules = {
    extensions: [".pdf"],
    mimeTypes: ["application/pdf"],
    maxBytes: 10,
    messages: { required: "required", type: "type", size: "size" },
  };
  const check = file(rules);
  const make = (name: string, bytes: number, type = "") => new File([new Uint8Array(bytes)], name, { type });

  it("requires a non-empty file", () => {
    expect(check(null)).toBe("required");
    expect(check(make("cv.pdf", 0))).toBe("required");
  });
  it("accepts a matching extension or a matching type", () => {
    expect(check(make("CV.PDF", 5))).toBeUndefined();
    expect(check(make("cv", 5, "application/pdf"))).toBeUndefined();
  });
  it("rejects other types and oversize files", () => {
    expect(check(make("cv.exe", 5, "application/octet-stream"))).toBe("type");
    expect(check(make("cv.pdf", 11))).toBe("size");
  });
});
