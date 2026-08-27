import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SearchHistoryList } from "@/components/searches/search-history-list";
import { getCurrentUserAndProfile } from "@/lib/data/current-user";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Minhas Pesquisas — CKS" };

export default async function PesquisasPage() {
  const session = await getCurrentUserAndProfile();
  if (!session) redirect("/login");

  const supabase = await createClient();
  const { data: searches } = await supabase
    .from("searches")
    .select("*")
    .eq("user_id", session.userId)
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold text-foreground">📊 Minhas Pesquisas</h1>
      <SearchHistoryList searches={searches ?? []} />
    </div>
  );
}
