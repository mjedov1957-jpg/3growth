import { describe, expect, it } from "vitest";
import { content } from "@/lib/content";
import {
  CONSULTATION_MINUTES,
  CONSULTATION_REMOTE,
  CONTACT_NUMBER,
  REGISTRATION_NUMBER,
  WHATSAPP_NUMBER,
  whatsappUrl,
} from "@/lib/site-config";

describe("Confirmed public service rules", () => {
  it("uses the supplied commercial registration number", () => {
    expect(REGISTRATION_NUMBER).toBe("7043232970");
  });
  it("uses the supplied phone for WhatsApp and telephone contact", () => {
    expect(CONTACT_NUMBER).toBe("+966548312204");
    expect(WHATSAPP_NUMBER).toBe("966548312204");
    expect(whatsappUrl("طلب استشارة")).toBe(
      `https://wa.me/966548312204?text=${encodeURIComponent("طلب استشارة")}`,
    );
  });
  it("offers a 30-minute remote consultation", () => {
    expect(CONSULTATION_MINUTES).toBe(30);
    expect(CONSULTATION_REMOTE).toBe(true);
  });
  it("excludes service pricing from both public dictionaries", () => {
    for (const lang of ["ar", "en"] as const) {
      expect(Object.keys(content[lang])).not.toContain("pricing");
      expect(JSON.stringify(content[lang])).not.toMatch(
        /1,500|2,400|2,800|2,600|2,000|2,500|600 ريال|SAR/,
      );
    }
  });
  it("groups ADOS and IQ assessments in the psychology specialty", () => {
    for (const lang of ["ar", "en"] as const) {
      const psychology = content[lang].specs.items.find((item) =>
        /القسم النفسي|Psychology/.test(item.t),
      );
      expect(psychology?.subs.some((service) => service.includes("ADOS"))).toBe(true);
      expect(psychology?.subs.some((service) => service.includes("IQ"))).toBe(true);
      expect(content[lang].specs.items.filter((item) => /ADOS|IQ/.test(item.t))).toHaveLength(0);
    }
  });
});
