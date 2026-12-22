import { describe, expect, it } from "vitest";

import { firstName, isValidEmail, isValidPhone } from "@/lib/profile";

describe("sign-up details", () => {
  it("accepts only 10-digit Indian mobile numbers", () => {
    expect(isValidPhone("9243029660")).toBe(true);
    expect(isValidPhone("92430")).toBe(false);
    expect(isValidPhone("1243029660")).toBe(false);
  });

  it("rejects malformed email addresses", () => {
    expect(isValidEmail("hello@railvex.media")).toBe(true);
    expect(isValidEmail("hello@railvex")).toBe(false);
  });

  it("greets with the first name only", () => {
    expect(firstName("om prakash soni")).toBe("om");
  });
});
