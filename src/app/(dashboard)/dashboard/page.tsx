import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { GreetingHeader } from "@/components/dashboard/greeting-header";
import { CaptacaoForm } from "@/components/captacao/captacao-form";
import { SearchHistoryList } from "@/components/searches/search-history-list";
import { getCurrentUserAndProfile } from "@/lib/data/current-user";
import { createClient } from "@/lib/supabase/server";
import { WHATSAPP_TEMPLATE_PADRAO } from "@/lib/constants/copy";

export const metadata: Metadata = { title: "Dashboard — CKS" };

export default async function DashboardPage() {
  const session = await getCurrentUserAndProfile();
  if (!session) redirect("/login");

  const { userId, profile } = session;
  const supabase = await createClient();
  const { data: searches } = await supabase
    .from("searches")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(5);

  return (
    <div className="space-y-8">
      <GreetingHeader nome={profile.nome} />

      <CaptacaoForm
        whatsappTemplate={profile.whatsapp_message_template || WHATSAPP_TEMPLATE_PADRAO}
        defaultEstado={profile.default_estado ?? ""}
        defaultCidade={profile.default_cidade ?? ""}
        defaultNicho={profile.default_nicho ?? ""}
        defaultQuantidade={profile.default_quantidade}
      />

      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold text-foreground">
          Minhas pesquisas
        </h2>
        <SearchHistoryList searches={searches ?? []} />
      </section>
    </div>
  );
}
