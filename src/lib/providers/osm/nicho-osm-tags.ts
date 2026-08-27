export interface OsmTagQuery {
  key: string;
  value: string;
}

/**
 * Mapeia cada nicho do spec para a(s) tag(s) OSM correspondentes.
 * OSM não tem uma taxonomia 1:1 com "nichos comerciais brasileiros", então
 * este mapeamento é uma aproximação best-effort — nichos sem entrada aqui
 * caem no fallback de busca por nome (ver overpass.ts).
 */
export const NICHO_OSM_TAGS: Record<string, OsmTagQuery[]> = {
  Restaurante: [{ key: "amenity", value: "restaurant" }],
  Pizzaria: [
    { key: "amenity", value: "restaurant" },
    { key: "amenity", value: "fast_food" },
  ],
  Hamburgueria: [{ key: "amenity", value: "fast_food" }],
  Cafeteria: [{ key: "amenity", value: "cafe" }],
  Padaria: [{ key: "shop", value: "bakery" }],
  Dentista: [{ key: "amenity", value: "dentist" }],
  Psicólogo: [
    { key: "healthcare", value: "psychotherapist" },
    { key: "office", value: "therapist" },
  ],
  Advogado: [{ key: "office", value: "lawyer" }],
  Clínica: [{ key: "amenity", value: "clinic" }],
  Estética: [{ key: "shop", value: "beauty" }],
  "Salão de beleza": [{ key: "shop", value: "hairdresser" }],
  Barbearia: [{ key: "shop", value: "hairdresser" }],
  "Loja de roupas": [{ key: "shop", value: "clothes" }],
  "Loja de móveis": [{ key: "shop", value: "furniture" }],
  Academia: [{ key: "leisure", value: "fitness_centre" }],
  "Pet shop": [{ key: "shop", value: "pet" }],
  Imobiliária: [{ key: "office", value: "estate_agent" }],
  Contabilidade: [{ key: "office", value: "accountant" }],
  Eletricista: [{ key: "craft", value: "electrician" }],
  Encanador: [{ key: "craft", value: "plumber" }],
  Fotógrafo: [
    { key: "shop", value: "photo" },
    { key: "craft", value: "photographer" },
  ],
  Fotografia: [
    { key: "shop", value: "photo" },
    { key: "craft", value: "photographer" },
  ],
  Arquitetura: [{ key: "office", value: "architect" }],
  Engenharia: [{ key: "office", value: "engineer" }],
  Marcenaria: [{ key: "craft", value: "carpenter" }],
  Vidraçaria: [{ key: "craft", value: "glaziery" }],
  Autoescola: [{ key: "amenity", value: "driving_school" }],
  Oficina: [{ key: "shop", value: "car_repair" }],
  Concessionária: [{ key: "shop", value: "car" }],
  Escola: [{ key: "amenity", value: "school" }],
  Cursos: [
    { key: "amenity", value: "language_school" },
    { key: "office", value: "educational_institution" },
  ],
  Hotel: [{ key: "tourism", value: "hotel" }],
  Pousada: [{ key: "tourism", value: "guest_house" }],
};

export function osmTagsForNicho(nicho: string): OsmTagQuery[] {
  return NICHO_OSM_TAGS[nicho] ?? [];
}
