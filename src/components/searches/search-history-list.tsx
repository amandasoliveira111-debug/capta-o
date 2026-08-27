import { SearchHistoryItem } from "@/components/searches/search-history-item";
import { EmptyState } from "@/components/shared/empty-state";
import type { SearchRow } from "@/types/database";

export function SearchHistoryList({ searches }: { searches: SearchRow[] }) {
  if (searches.length === 0) {
    return (
      <EmptyState
        icon="📊"
        title="Nenhuma pesquisa ainda"
        description="Suas capturas aparecerão aqui assim que você iniciar a primeira."
      />
    );
  }

  return (
    <div className="space-y-2">
      {searches.map((search) => (
        <SearchHistoryItem key={search.id} search={search} />
      ))}
    </div>
  );
}
