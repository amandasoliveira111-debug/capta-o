import type { SiteStatus } from "@/lib/detection/website-detector";
import type { LeadScoreBucket } from "@/types/database";

export interface LeadScoreInput {
  siteStatus: SiteStatus;
  hasWhatsapp: boolean;
  hasInstagram: boolean;
  rating?: number;
  reviewCount?: number;
  hasOpeningHours: boolean;
  nicheRelevance: "high" | "medium" | "low";
}

export interface LeadScoreResult {
  score: number;
  bucket: LeadScoreBucket;
}

function siteStatusPoints(status: SiteStatus): number {
  if (status === "NO_SITE") return 30;
  if (status === "NEEDS_VERIFICATION") return 15;
  return 0;
}

function ratingPoints(rating?: number): number {
  if (rating === undefined) return 0;
  if (rating >= 4.5) return 15;
  if (rating >= 4.0) return 12;
  if (rating >= 3.5) return 8;
  if (rating >= 3.0) return 4;
  return 0;
}

function reviewVolumePoints(reviewCount?: number): number {
  if (reviewCount === undefined) return 0;
  if (reviewCount >= 100) return 10;
  if (reviewCount >= 50) return 7;
  if (reviewCount >= 20) return 4;
  if (reviewCount >= 5) return 2;
  return 0;
}

function nicheRelevancePoints(relevance: LeadScoreInput["nicheRelevance"]): number {
  if (relevance === "high") return 5;
  if (relevance === "medium") return 3;
  return 0;
}

function bucketFor(score: number, hasWhatsapp: boolean): LeadScoreBucket {
  // Alta exige WhatsApp explicitamente: um lead que não pode ser mensagem
  // não deveria ranquear como prioridade máxima só por ter boas avaliações.
  if (score >= 70 && hasWhatsapp) return "alta";
  if (score >= 40) return "media";
  return "baixa";
}

/**
 * 0-100 weighted score. Alta (>=70) is only reachable with both a genuine
 * opportunity (NO_SITE) and WhatsApp reachability — a lead a rep can't
 * message shouldn't rank as high priority no matter how good it looks
 * otherwise.
 */
export function computeLeadScore(input: LeadScoreInput): LeadScoreResult {
  const score =
    siteStatusPoints(input.siteStatus) +
    (input.hasWhatsapp ? 20 : 0) +
    (input.hasInstagram ? 10 : 0) +
    ratingPoints(input.rating) +
    reviewVolumePoints(input.reviewCount) +
    (input.hasOpeningHours ? 10 : 0) +
    nicheRelevancePoints(input.nicheRelevance);

  const clamped = Math.max(0, Math.min(100, score));
  return { score: clamped, bucket: bucketFor(clamped, input.hasWhatsapp) };
}
