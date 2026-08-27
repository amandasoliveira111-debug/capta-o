import type { BusinessDataProvider, BusinessSearchParams } from "./business-data-provider";
import type { RawBusinessResult } from "@/types/business";
import { gerarNomeNegocio } from "./fixtures/nomes";
import { gerarDescricao } from "./fixtures/descricoes";

const DDD_POR_UF: Record<string, string> = {
  SP: "11", RJ: "21", MG: "31", PR: "41", RS: "51", SC: "48", BA: "71",
  PE: "81", CE: "85", GO: "62", DF: "61", ES: "27", PA: "91", AM: "92",
  MT: "65", MS: "67", PB: "83", RN: "84", AL: "82", PI: "86", MA: "98",
  SE: "79", RO: "69", TO: "63", AC: "68", AP: "96", RR: "95",
};

const TIPOS_LOGRADOURO = ["Rua", "Avenida", "Alameda", "Travessa"];
const NOMES_LOGRADOURO = [
  "das Flores", "Sete de Setembro", "Brasil", "Rio Branco", "das Palmeiras",
  "Barão do Rio Branco", "Santos Dumont", "das Acácias", "XV de Novembro",
  "Getúlio Vargas", "Tiradentes", "das Laranjeiras", "Marechal Deodoro",
];

const BAIRROS_GENERICOS = ["Centro", "Jardim das Rosas", "Vila Nova", "Boa Vista"];

function mulberry32(seed: number) {
  let a = seed;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gerarTelefone(uf: string, rng: () => number): string {
  const ddd = DDD_POR_UF[uf] ?? "11";
  // Celular BR válido: DDD (2) + 9 + XXXX-XXXX (8) = 11 dígitos ao todo.
  const prefixo = 1000 + Math.floor(rng() * 8999);
  const sufixo = 1000 + Math.floor(rng() * 8999);
  return `(${ddd}) 9${prefixo}-${sufixo}`;
}

function gerarEndereco(rng: () => number): { street: string; number: string } {
  const tipo = TIPOS_LOGRADOURO[Math.floor(rng() * TIPOS_LOGRADOURO.length)];
  const nome = NOMES_LOGRADOURO[Math.floor(rng() * NOMES_LOGRADOURO.length)];
  const numero = String(100 + Math.floor(rng() * 4800));
  return { street: `${tipo} ${nome}`, number: numero };
}

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 20);
}

/**
 * Generates a business's "website-like" fields following a fixed mix so
 * the WebsiteDetector's three branches are all exercised in practice:
 * ~15% a real custom domain (HAS_SITE, filtered out downstream), ~30%
 * ambiguous/malformed (NEEDS_VERIFICATION), ~55% social-only or none
 * (NO_SITE).
 */
function gerarCamposDeWebsite(
  nomeSlug: string,
  instagramHandle: string | undefined,
  rng: () => number,
): string[] {
  const roll = rng();

  if (roll < 0.15) {
    const tld = rng() > 0.5 ? "com.br" : "com";
    return [`www.${nomeSlug}.${tld}`];
  }

  if (roll < 0.45) {
    const variantes = [
      `${nomeSlug}..site`,
      `linktr/${nomeSlug}`,
      `http://`,
      `pagina-em-construcao`,
      `${nomeSlug}_perfil`,
    ];
    return [variantes[Math.floor(rng() * variantes.length)]];
  }

  const campos: string[] = [];
  if (instagramHandle && rng() > 0.2) {
    campos.push(`https://instagram.com/${instagramHandle.replace("@", "")}`);
  }
  if (rng() > 0.6) {
    campos.push("https://www.facebook.com/perfil");
  }
  return campos;
}

export const MockBusinessDataProvider: BusinessDataProvider = {
  async search(params: BusinessSearchParams): Promise<RawBusinessResult[]> {
    const rng = mulberry32(Date.now() ^ Math.floor(Math.random() * 1_000_000));
    const candidateCount = Math.ceil(params.limit * 1.6);
    const results: RawBusinessResult[] = [];

    for (let i = 0; i < candidateCount; i++) {
      const nome = gerarNomeNegocio(params.niche, rng);
      const nomeSlug = slugify(nome);
      const { street, number } = gerarEndereco(rng);
      const bairro =
        params.neighborhood ||
        BAIRROS_GENERICOS[Math.floor(rng() * BAIRROS_GENERICOS.length)];

      const temInstagram = rng() > 0.35;
      const instagramHandle = temInstagram ? `@${nomeSlug}` : undefined;

      const temTelefone = rng() > 0.2;
      const phone = temTelefone ? gerarTelefone(params.state, rng) : undefined;

      const temAvaliacao = rng() > 0.1;
      const rating = temAvaliacao
        ? Math.round((3 + rng() * 2) * 10) / 10
        : undefined;
      const reviewCount = temAvaliacao
        ? Math.floor(rng() * rng() * 400)
        : undefined;

      const temHorario = rng() > 0.3;
      const openingHours = temHorario ? "Seg a Sáb, 09h às 18h" : undefined;

      results.push({
        externalId: `mock-${Date.now()}-${i}`,
        name: nome,
        niche: params.niche,
        address: {
          street,
          number,
          neighborhood: bairro,
          city: params.city,
          state: params.state,
        },
        phone,
        instagramHandle,
        googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${nome} ${bairro} ${params.city}`)}`,
        rating,
        reviewCount,
        openingHours,
        description: gerarDescricao(params.niche, bairro, params.city, rng),
        websiteLikeFields: gerarCamposDeWebsite(nomeSlug, instagramHandle, rng),
      });
    }

    return results;
  },
};
