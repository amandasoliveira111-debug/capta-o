import type { BusinessDataProvider, BusinessSearchParams } from "./business-data-provider";
import type { RawBusinessResult } from "@/types/business";
import { geocodeToBbox } from "./osm/geocode";
import { searchOsmElements, type OsmElement } from "./osm/overpass";
import { osmTagsForNicho } from "./osm/nicho-osm-tags";

function normalizeInstagramHandle(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;

  if (trimmed.includes("instagram.com")) {
    try {
      const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
      const handle = url.pathname.replace(/\//g, "");
      return handle ? `@${handle}` : undefined;
    } catch {
      return undefined;
    }
  }

  const handle = trimmed.replace(/^@/, "");
  return handle ? `@${handle}` : undefined;
}

function extractAddress(
  tags: Record<string, string>,
  fallbackNeighborhood: string,
  city: string,
  state: string,
) {
  return {
    street: tags["addr:street"],
    number: tags["addr:housenumber"],
    neighborhood: tags["addr:suburb"] || fallbackNeighborhood || tags["addr:city"] || city,
    city: tags["addr:city"] || city,
    state,
  };
}

function extractDescription(tags: Record<string, string>): string | undefined {
  // Só informação factual extraída de tags reais — nunca texto inventado
  // sobre o negócio.
  if (tags.cuisine) {
    return `Tipo de cozinha: ${tags.cuisine.replace(/_/g, ", ")}.`;
  }
  return undefined;
}

function elementToRawBusiness(
  el: OsmElement,
  niche: string,
  fallbackNeighborhood: string,
  city: string,
  state: string,
): RawBusinessResult | null {
  const tags = el.tags;
  if (!tags?.name) return null;

  const lat = el.lat ?? el.center?.lat;
  const lon = el.lon ?? el.center?.lon;

  const website = tags.website || tags["contact:website"] || undefined;
  const instagramRaw = tags["contact:instagram"];
  const instagramHandle = normalizeInstagramHandle(instagramRaw);

  const websiteLikeFields = [website, instagramRaw].filter(
    (v): v is string => Boolean(v),
  );

  return {
    externalId: `osm-${el.type}-${el.id}`,
    name: tags.name,
    niche,
    address: extractAddress(tags, fallbackNeighborhood, city, state),
    phone: tags.phone || tags["contact:phone"] || undefined,
    instagramHandle,
    googleMapsUrl:
      lat !== undefined && lon !== undefined
        ? `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`
        : undefined,
    rating: undefined,
    reviewCount: undefined,
    openingHours: tags.opening_hours,
    description: extractDescription(tags),
    websiteLikeFields,
  };
}

/**
 * Provedor de dados reais via OpenStreetMap (Nominatim para geocodificação
 * + Overpass API para busca de estabelecimentos). Gratuito, sem chave de
 * API. Limitações conhecidas: sem nota/avaliações do Google, cobertura de
 * telefone/site/Instagram depende do que voluntários mapearam no OSM.
 */
export const OsmBusinessDataProvider: BusinessDataProvider = {
  async search(params: BusinessSearchParams): Promise<RawBusinessResult[]> {
    const bbox = await geocodeToBbox(params.neighborhood, params.city, params.state);
    if (!bbox) return [];

    const tags = osmTagsForNicho(params.niche);
    const fallbackText = tags.length === 0 ? params.niche : null;
    const overfetchCount = Math.ceil(params.limit * 2.5);

    const elements = await searchOsmElements(bbox, tags, fallbackText, overfetchCount);

    const results: RawBusinessResult[] = [];
    const seenNames = new Set<string>();

    for (const el of elements) {
      const business = elementToRawBusiness(
        el,
        params.niche,
        params.neighborhood ?? "",
        params.city,
        params.state,
      );
      if (!business) continue;

      // Evita duplicatas óbvias (mesmo nome mapeado como node + way).
      const dedupeKey = business.name.toLowerCase().trim();
      if (seenNames.has(dedupeKey)) continue;
      seenNames.add(dedupeKey);

      results.push(business);
    }

    return results;
  },
};
