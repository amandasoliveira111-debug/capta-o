import type { RawBusinessResult } from "@/types/business";

export interface BusinessSearchParams {
  state: string;
  city: string;
  neighborhood?: string;
  niche: string;
  limit: 10 | 25 | 50 | 100;
}

/**
 * Source of business listings. The only implementation today is
 * MockBusinessDataProvider — swap it for a real provider (Google Places,
 * Outscraper, SerpApi...) later without touching any UI code.
 */
export interface BusinessDataProvider {
  search(params: BusinessSearchParams): Promise<RawBusinessResult[]>;
}
