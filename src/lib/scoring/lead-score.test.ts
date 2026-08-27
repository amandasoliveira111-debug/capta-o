import { describe, it, expect } from "vitest";
import { computeLeadScore } from "./lead-score";

describe("computeLeadScore", () => {
  it("classifica como alta oportunidade quando sem site + WhatsApp + boa presença", () => {
    const result = computeLeadScore({
      siteStatus: "NO_SITE",
      hasWhatsapp: true,
      hasInstagram: true,
      rating: 4.8,
      reviewCount: 150,
      hasOpeningHours: true,
      nicheRelevance: "high",
    });
    expect(result.bucket).toBe("alta");
    expect(result.score).toBe(100);
  });

  it("exige NO_SITE + WhatsApp para atingir o bucket alta (>=70)", () => {
    const semSiteComWhatsapp = computeLeadScore({
      siteStatus: "NO_SITE",
      hasWhatsapp: true,
      hasInstagram: false,
      hasOpeningHours: false,
      nicheRelevance: "low",
    });
    expect(semSiteComWhatsapp.score).toBe(50);
    expect(semSiteComWhatsapp.bucket).toBe("media");
  });

  it("nunca é alta oportunidade sem WhatsApp, mesmo com site status NO_SITE", () => {
    const semWhatsapp = computeLeadScore({
      siteStatus: "NO_SITE",
      hasWhatsapp: false,
      hasInstagram: true,
      rating: 5,
      reviewCount: 500,
      hasOpeningHours: true,
      nicheRelevance: "high",
    });
    expect(semWhatsapp.bucket).not.toBe("alta");
  });

  it("classifica como baixa oportunidade quando não há sinais de contato", () => {
    const result = computeLeadScore({
      siteStatus: "NEEDS_VERIFICATION",
      hasWhatsapp: false,
      hasInstagram: false,
      hasOpeningHours: false,
      nicheRelevance: "low",
    });
    expect(result.score).toBeLessThan(40);
    expect(result.bucket).toBe("baixa");
  });

  it("nunca retorna score fora do intervalo 0-100", () => {
    const result = computeLeadScore({
      siteStatus: "NO_SITE",
      hasWhatsapp: true,
      hasInstagram: true,
      rating: 5,
      reviewCount: 10000,
      hasOpeningHours: true,
      nicheRelevance: "high",
    });
    expect(result.score).toBeLessThanOrEqual(100);
    expect(result.score).toBeGreaterThanOrEqual(0);
  });
});
