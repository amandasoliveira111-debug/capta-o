"use server";

import { createClient } from "@/lib/supabase/server";
import { captacaoSchema } from "@/lib/validators/schemas";
import { OsmBusinessDataProvider } from "@/lib/providers/osm-business-data-provider";
import { classifyWebsiteStatus } from "@/lib/detection/website-detector";
import { computeLeadScore } from "@/lib/scoring/lead-score";
import { relevanceForNicho } from "@/lib/constants/nichos";
import { normalizeBrazilianPhone } from "@/lib/whatsapp/build-wa-link";
import type { LeadRow, StatusFiltro } from "@/types/database";
import type { CaptacaoInput } from "@/lib/validators/schemas";

export interface RunCaptacaoResult {
  success: boolean;
  error?: string;
  searchId?: string;
  leads?: LeadRow[];
}

function siteStatusPassesFilter(
  status: "NO_SITE" | "HAS_SITE" | "NEEDS_VERIFICATION",
  filtro: StatusFiltro,
): boolean {
  if (filtro === "todos") return true;
  if (filtro === "com_site") return status === "HAS_SITE";
  // "sem_site" (padrão): nunca mostra HAS_SITE — só oportunidades reais ou
  // pendentes de verificação.
  return status === "NO_SITE" || status === "NEEDS_VERIFICATION";
}

export async function runCaptacaoAction(input: unknown): Promise<RunCaptacaoResult> {
  const parsed = captacaoSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Filtros inválidos." };
  }
  const params: CaptacaoInput = parsed.data;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Sessão expirada. Faça login novamente." };
  }

  let rawResults;
  try {
    rawResults = await OsmBusinessDataProvider.search({
      state: params.estado,
      city: params.cidade,
      neighborhood: params.bairro,
      niche: params.nicho,
      limit: params.quantidade,
    });
  } catch {
    return {
      success: false,
      error: "Não foi possível consultar o OpenStreetMap agora. Tente novamente em instantes.",
    };
  }

  const nicheRelevance = relevanceForNicho(params.nicho);

  const candidatos = rawResults.map((business) => {
    const deteccao = classifyWebsiteStatus(business.websiteLikeFields);
    const telefoneNormalizado = normalizeBrazilianPhone(business.phone);
    const { score, bucket } = computeLeadScore({
      siteStatus: deteccao.status,
      hasWhatsapp: telefoneNormalizado !== null,
      hasInstagram: Boolean(business.instagramHandle),
      rating: business.rating,
      reviewCount: business.reviewCount,
      hasOpeningHours: Boolean(business.openingHours),
      nicheRelevance,
    });

    return { business, deteccao, telefoneNormalizado, score, bucket };
  });

  const filtrados = candidatos
    .filter((c) => siteStatusPassesFilter(c.deteccao.status, params.statusFiltro))
    .slice(0, params.quantidade);

  const { data: searchRow, error: searchError } = await supabase
    .from("searches")
    .insert({
      user_id: user.id,
      estado: params.estado,
      cidade: params.cidade,
      bairro: params.bairro || null,
      nicho: params.nicho,
      quantidade_solicitada: params.quantidade,
      status_filtro: params.statusFiltro,
      result_count: filtrados.length,
    })
    .select()
    .single();

  if (searchError || !searchRow) {
    return { success: false, error: "Não foi possível salvar a pesquisa." };
  }

  if (filtrados.length === 0) {
    return { success: true, searchId: searchRow.id, leads: [] };
  }

  const leadsToInsert = filtrados.map(({ business, deteccao, telefoneNormalizado, score, bucket }) => ({
    user_id: user.id,
    search_id: searchRow.id,
    nome: business.name,
    nicho: business.niche,
    estado: business.address.state,
    cidade: business.address.city,
    bairro: business.address.neighborhood,
    endereco: business.address.street
      ? `${business.address.street}, ${business.address.number ?? ""}`.trim()
      : null,
    telefone_raw: business.phone ?? null,
    telefone_normalizado: telefoneNormalizado,
    instagram_handle: business.instagramHandle ?? null,
    google_maps_url: business.googleMapsUrl ?? null,
    rating: business.rating ?? null,
    review_count: business.reviewCount ?? null,
    horario_funcionamento: business.openingHours ?? null,
    descricao: business.description ?? null,
    site_status: deteccao.status,
    site_status_matched_field: deteccao.matchedField ?? null,
    lead_score: score,
    lead_score_bucket: bucket,
    crm_status: "novo" as const,
    notes: "",
    is_favorito: false,
  }));

  const { data: insertedLeads, error: leadsError } = await supabase
    .from("leads")
    .insert(leadsToInsert)
    .select();

  if (leadsError || !insertedLeads) {
    return { success: false, error: "Não foi possível salvar os leads encontrados." };
  }

  return { success: true, searchId: searchRow.id, leads: insertedLeads };
}
