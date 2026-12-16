import { describe, expect, it } from "vitest";
import { inquiryRecipient, site } from "./site";

describe("inquiry mail", () => {
  it("shows Daniel on the contact page and delivers submissions to Jonathan", () => {
    expect(site.contactEmail).toBe("daniel@americantriangle.com");
    expect(inquiryRecipient(undefined)).toBe("jonathan@americantriangle.com");
    expect(inquiryRecipient("")).toBe("jonathan@americantriangle.com");
    expect(inquiryRecipient("  ")).toBe("jonathan@americantriangle.com");
  });

  it("uses a configured inbox when one is set", () => {
    expect(inquiryRecipient(" ops@example.com ")).toBe("ops@example.com");
  });
});
