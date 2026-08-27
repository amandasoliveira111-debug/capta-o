import type { Metadata } from "next";
import { LeadsListView } from "@/components/leads/leads-list-view";

export const metadata: Metadata = { title: "Meus Leads — CKS" };

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold text-foreground">🎯 Meus Leads</h1>
      <LeadsListView favoritesOnly={false} searchParams={params} />
    </div>
  );
}
