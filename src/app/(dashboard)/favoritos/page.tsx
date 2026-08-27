import type { Metadata } from "next";
import { LeadsListView } from "@/components/leads/leads-list-view";

export const metadata: Metadata = { title: "Favoritos — CKS" };

export default async function FavoritosPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold text-foreground">⭐ Favoritos</h1>
      <LeadsListView favoritesOnly searchParams={params} />
    </div>
  );
}
