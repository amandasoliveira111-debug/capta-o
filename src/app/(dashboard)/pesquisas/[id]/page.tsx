import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { LeadCard } from "@/components/leads/lead-card";
import { EmptyState } from "@/components/shared/empty-state";
import { getCurrentUserAndProfile } from "@/lib/data/current-user";
import { createClient } from "@/lib/supabase/server";
import { MICROCOPY, WHATSAPP_TEMPLATE_PADRAO } from "@/lib/constants/copy";

export const metadata: Metadata = { title: "Resultado da pesquisa — CKS" };

export default async function PesquisaDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getCurrentUserAndProfile();
  if (!session) redirect("/login");

  const supabase = await createClient();
  const { data: search } = await supabase
    .from("searches")
    .select("*")
    .eq("id", id)
    .eq("user_id", session.userId)
    .single();

  if (!search) notFound();

  const { data: leads } = await supabase
    .from("leads")
    .select("*")
    .eq("search_id", id)
    .eq("user_id", session.userId)
    .order("lead_score", { ascending: false });

  const local = [search.bairro, search.cidade].filter(Boolean).join(" — ") || search.cidade;

  return (
    <div className="space-y-6">
      <Link
        href="/pesquisas"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4" />
        Minhas Pesquisas
      </Link>

      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">
          {search.nicho} — {local}/{search.estado}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {MICROCOPY.resultadoEncontrado(leads?.length ?? 0)}
        </p>
      </div>

      {leads && leads.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {leads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              whatsappTemplate={
                session.profile.whatsapp_message_template || WHATSAPP_TEMPLATE_PADRAO
              }
            />
          ))}
        </div>
      ) : (
        <EmptyState icon="🦈" title={MICROCOPY.vazio.titulo} description={MICROCOPY.vazio.texto} />
      )}
    </div>
  );
}
