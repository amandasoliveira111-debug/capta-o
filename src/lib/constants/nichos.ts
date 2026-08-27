export type NicheRelevance = "high" | "medium" | "low";

export interface NichoPreset {
  label: string;
  relevance: NicheRelevance;
}

// Lista de nichos do spec (seção 3). "Outros" permite nicho personalizado.
export const NICHOS: NichoPreset[] = [
  { label: "Restaurante", relevance: "high" },
  { label: "Dentista", relevance: "high" },
  { label: "Psicólogo", relevance: "medium" },
  { label: "Advogado", relevance: "high" },
  { label: "Clínica", relevance: "high" },
  { label: "Estética", relevance: "high" },
  { label: "Salão de beleza", relevance: "medium" },
  { label: "Barbearia", relevance: "medium" },
  { label: "Loja de roupas", relevance: "medium" },
  { label: "Loja de móveis", relevance: "medium" },
  { label: "Academia", relevance: "medium" },
  { label: "Pet shop", relevance: "medium" },
  { label: "Imobiliária", relevance: "high" },
  { label: "Contabilidade", relevance: "high" },
  { label: "Eletricista", relevance: "low" },
  { label: "Encanador", relevance: "low" },
  { label: "Fotógrafo", relevance: "medium" },
  { label: "Fotografia", relevance: "medium" },
  { label: "Arquitetura", relevance: "high" },
  { label: "Engenharia", relevance: "high" },
  { label: "Marcenaria", relevance: "medium" },
  { label: "Vidraçaria", relevance: "low" },
  { label: "Autoescola", relevance: "medium" },
  { label: "Oficina", relevance: "medium" },
  { label: "Concessionária", relevance: "high" },
  { label: "Escola", relevance: "high" },
  { label: "Cursos", relevance: "high" },
  { label: "Hotel", relevance: "high" },
  { label: "Pousada", relevance: "high" },
  { label: "Pizzaria", relevance: "medium" },
  { label: "Hamburgueria", relevance: "medium" },
  { label: "Cafeteria", relevance: "medium" },
  { label: "Padaria", relevance: "medium" },
  { label: "Outros", relevance: "low" },
];

export function relevanceForNicho(nicho: string): NicheRelevance {
  const found = NICHOS.find(
    (n) => n.label.toLowerCase() === nicho.trim().toLowerCase(),
  );
  return found?.relevance ?? "medium";
}
