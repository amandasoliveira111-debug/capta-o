import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { formatDateRelative } from "@/lib/utils";
import type { SearchRow } from "@/types/database";

export function SearchHistoryItem({ search }: { search: SearchRow }) {
  const local = [search.bairro, search.cidade].filter(Boolean).join(" — ") || search.cidade;

  return (
    <Link
      href={`/pesquisas/${search.id}`}
      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-primary/30"
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">
          {search.nicho} — {local}/{search.estado}
        </p>
        <p className="text-xs text-muted-foreground">
          {search.result_count === 1
            ? "1 oportunidade"
            : `${search.result_count} oportunidades`}{" "}
          · {formatDateRelative(search.created_at)}
        </p>
      </div>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
    </Link>
  );
}
