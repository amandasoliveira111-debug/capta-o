import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUserAndProfile } from "@/lib/data/current-user";
import { LeadFiltersBar } from "@/components/leads/lead-filters-bar";
import { LeadCard } from "@/components/leads/lead-card";
import { EmptyState } from "@/components/shared/empty-state";
import { WHATSAPP_TEMPLATE_PADRAO } from "@/lib/constants/copy";
import { isoDaysAgo } from "@/lib/utils";
import type { CrmStatus } from "@/types/database";

interface LeadsListViewProps {
  favoritesOnly: boolean;
  searchParams: Record<string, string | string[] | undefined>;
}

function paramString(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export async function LeadsListView({ favoritesOnly, searchParams }: LeadsListViewProps) {
  const session = await getCurrentUserAndProfile();
  if (!session) return null;
  const { userId, profile } = session;

  const nicho = paramString(searchParams.nicho);
  const local = paramString(searchParams.local);
  const estado = paramString(searchParams.estado);
  const crm = paramString(searchParams.crm) as CrmStatus | undefined;
  const periodo = paramString(searchParams.periodo);

  const supabase = await createClient();
  let query = supabase
    .from("leads")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (favoritesOnly) query = query.eq("is_favorito", true);
  if (nicho) query = query.ilike("nicho", `%${nicho}%`);
  if (local) query = query.or(`cidade.ilike.%${local}%,bairro.ilike.%${local}%`);
  if (estado) query = query.eq("estado", estado);
  if (crm) query = query.eq("crm_status", crm);
  if (periodo && periodo !== "todos") {
    query = query.gte("created_at", isoDaysAgo(Number(periodo)));
  }

  const { data: leads } = await query.limit(100);

  return (
    <div className="space-y-4">
      <Suspense fallback={<div className="h-24 rounded-xl border border-border bg-card" />}>
        <LeadFiltersBar />
      </Suspense>

      {leads && leads.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {leads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              whatsappTemplate={profile.whatsapp_message_template || WHATSAPP_TEMPLATE_PADRAO}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={favoritesOnly ? "⭐" : "🎯"}
          title={
            favoritesOnly
              ? "Nenhum lead salvo ainda"
              : "Nenhum lead encontrado"
          }
          description={
            favoritesOnly
              ? "Salve oportunidades durante a captação para encontrá-las aqui depois."
              : "Ajuste os filtros ou inicie uma nova captação no Dashboard."
          }
        />
      )}
    </div>
  );
}
