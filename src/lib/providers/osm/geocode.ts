const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
// Nominatim exige um User-Agent identificável (política de uso do OSM) —
// não é uma chave de API, mas precisa apontar para o projeto real.
const USER_AGENT = "CKS-CaptacaoShark/1.0 (contato: suporte@cks.app)";

export interface BoundingBox {
  south: number;
  north: number;
  west: number;
  east: number;
}

async function fetchWithTimeout(url: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Geocodifica "bairro, cidade, estado" para uma bounding box via Nominatim.
 * Sem bairro, retorna a bbox da cidade inteira (pode ser bem ampla).
 * Retorna null se nada for encontrado.
 */
export async function geocodeToBbox(
  neighborhood: string | undefined,
  city: string,
  state: string,
): Promise<BoundingBox | null> {
  const query = [neighborhood, city, state, "Brazil"].filter(Boolean).join(", ");
  const url = `${NOMINATIM_URL}?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(query)}`;

  const response = await fetchWithTimeout(url, 8000);
  if (!response.ok) return null;

  const results = (await response.json()) as Array<{ boundingbox: string[] }>;
  const first = results[0];
  if (!first) return null;

  const [south, north, west, east] = first.boundingbox.map(Number);
  if ([south, north, west, east].some((n) => Number.isNaN(n))) return null;

  return { south, north, west, east };
}
