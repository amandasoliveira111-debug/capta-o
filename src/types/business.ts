export interface BusinessAddress {
  street?: string;
  number?: string;
  neighborhood: string;
  city: string;
  state: string;
}

export interface RawBusinessResult {
  externalId: string;
  name: string;
  niche: string;
  address: BusinessAddress;
  phone?: string;
  instagramHandle?: string;
  googleMapsUrl?: string;
  rating?: number;
  reviewCount?: number;
  openingHours?: string;
  description?: string;
  /** Every URL-like string the (mock) scrape turned up — 0..n entries. */
  websiteLikeFields: string[];
}
