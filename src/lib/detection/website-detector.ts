export type SiteStatus = "NO_SITE" | "HAS_SITE" | "NEEDS_VERIFICATION";

export interface WebsiteDetectionResult {
  status: SiteStatus;
  matchedField?: string;
  reason:
    | "custom_domain_found"
    | "only_social_or_directory"
    | "no_fields"
    | "unparseable_field";
}

/**
 * Hosts that show up next to businesses all the time but are never a
 * "site próprio" per the product spec — social networks, maps, review
 * aggregators and BR business directories.
 */
const SOCIAL_OR_DIRECTORY_HOSTS = [
  "instagram.com",
  "facebook.com",
  "fb.com",
  "linktr.ee",
  "linktree.com",
  "tiktok.com",
  "linkedin.com",
  "youtube.com",
  "youtu.be",
  "wa.me",
  "whatsapp.com",
  "google.com",
  "goo.gl",
  "maps.app.goo.gl",
  "yelp.com",
  "tripadvisor.com",
  "tripadvisor.com.br",
  "olx.com.br",
  "mercadolivre.com.br",
  "guiamais.com.br",
  "apontador.com.br",
  "telelistas.net",
  "solutudo.com.br",
  "foursquare.com",
];

type HostClassification = "SOCIAL_OR_DIRECTORY" | "CUSTOM_DOMAIN" | "UNPARSEABLE";

function extractHost(field: string): string | null {
  const candidate = field.includes("://") ? field : `https://${field}`;
  try {
    const url = new URL(candidate);
    return url.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return null;
  }
}

function isWellFormedDomain(host: string): boolean {
  // require at least one dot and a plausible TLD (2+ letters), reject bare
  // words / truncated fragments the mock provider uses to simulate noise.
  return /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(host);
}

function classifyField(field: string): HostClassification {
  const trimmed = field.trim();
  if (!trimmed) return "UNPARSEABLE";

  const host = extractHost(trimmed);
  if (!host || !isWellFormedDomain(host)) return "UNPARSEABLE";

  const isKnownDirectory = SOCIAL_OR_DIRECTORY_HOSTS.some(
    (known) => host === known || host.endsWith(`.${known}`),
  );

  return isKnownDirectory ? "SOCIAL_OR_DIRECTORY" : "CUSTOM_DOMAIN";
}

/**
 * Classifies a business's discovered "website-like" fields into a
 * SiteStatus. This is the single source of truth for the platform's core
 * rule: businesses with a real site are never shown as opportunities, and
 * anything ambiguous is flagged for manual verification instead of being
 * mislabeled as "sem site".
 */
export function classifyWebsiteStatus(
  fields: string[],
): WebsiteDetectionResult {
  if (fields.length === 0) {
    return { status: "NO_SITE", reason: "no_fields" };
  }

  let unparseableField: string | undefined;

  for (const field of fields) {
    const classification = classifyField(field);
    if (classification === "CUSTOM_DOMAIN") {
      return { status: "HAS_SITE", matchedField: field, reason: "custom_domain_found" };
    }
    if (classification === "UNPARSEABLE" && !unparseableField) {
      unparseableField = field;
    }
  }

  if (unparseableField) {
    return {
      status: "NEEDS_VERIFICATION",
      matchedField: unparseableField,
      reason: "unparseable_field",
    };
  }

  return { status: "NO_SITE", reason: "only_social_or_directory" };
}
