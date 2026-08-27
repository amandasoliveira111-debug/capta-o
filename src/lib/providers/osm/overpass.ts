import type { BoundingBox } from "./geocode";
import type { OsmTagQuery } from "./nicho-osm-tags";

// Instância principal + espelho: a instância pública oficial costuma
// devolver 504 sob carga, então tentamos as duas antes de desistir.
const OVERPASS_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
];
const RETRYABLE_STATUS = new Set([429, 502, 503, 504]);
const USER_AGENT = "CKS-CaptacaoShark/1.0 (contato: suporte@cks.app)";

export interface OsmElement {
  type: "node" | "way" | "relation";
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function bboxClause(bbox: BoundingBox): string {
  return `(${bbox.south},${bbox.west},${bbox.north},${bbox.east})`;
}

function buildQuery(
  bbox: BoundingBox,
  tags: OsmTagQuery[],
  fallbackText: string | null,
  limit: number,
): string {
  const clause = bboxClause(bbox);
  const lines: string[] = [];

  if (tags.length > 0) {
    for (const { key, value } of tags) {
      lines.push(`  node["${key}"="${value}"]${clause};`);
      lines.push(`  way["${key}"="${value}"]${clause};`);
    }
  } else if (fallbackText) {
    const pattern = escapeRegex(fallbackText);
    lines.push(`  node["name"~"${pattern}",i]${clause};`);
    lines.push(`  way["name"~"${pattern}",i]${clause};`);
  }

  return `[out:json][timeout:25];\n(\n${lines.join("\n")}\n);\nout center body ${limit};`;
}

async function fetchWithTimeout(url: string, body: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "POST",
      headers: {
        "User-Agent": USER_AGENT,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `data=${encodeURIComponent(body)}`,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Tenta cada endpoint do Overpass (instância oficial + espelho), com uma
 * repetição em caso de erro transitório (a instância pública é conhecida
 * por devolver 502/503/504 sob carga).
 */
async function fetchOverpass(query: string): Promise<Response> {
  let lastError: unknown;

  for (const endpoint of OVERPASS_ENDPOINTS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetchWithTimeout(endpoint, query, 20000);
        if (response.ok) return response;
        if (!RETRYABLE_STATUS.has(response.status)) return response;
        lastError = new Error(`Overpass respondeu ${response.status}`);
      } catch (err) {
        lastError = err;
      }
      await sleep(1500);
    }
  }

  throw lastError ?? new Error("Overpass indisponível.");
}

/**
 * Busca elementos (nodes/ways) no Overpass API dentro de uma bounding box,
 * filtrando por tags OSM correspondentes ao nicho — ou, se o nicho não tem
 * mapeamento conhecido, por regex no nome (fallback para nichos digitados
 * pelo usuário).
 */
export async function searchOsmElements(
  bbox: BoundingBox,
  tags: OsmTagQuery[],
  fallbackText: string | null,
  limit: number,
): Promise<OsmElement[]> {
  if (tags.length === 0 && !fallbackText) {
    return [];
  }

  const query = buildQuery(bbox, tags, fallbackText, limit);
  const response = await fetchOverpass(query);
  if (!response.ok) {
    throw new Error(`Overpass API respondeu ${response.status}`);
  }

  const data = (await response.json()) as { elements: OsmElement[] };
  return data.elements.filter((el) => el.tags?.name);
}
