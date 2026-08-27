import type { LeadScoreBucket } from "@/types/database";
import { cn } from "@/lib/utils";

const BUCKET_CONFIG: Record<LeadScoreBucket, { label: string; dot: string; classes: string }> = {
  alta: {
    label: "Alta oportunidade",
    dot: "🟢",
    classes: "border-primary/30 bg-primary/10 text-primary",
  },
  media: {
    label: "Média oportunidade",
    dot: "🟡",
    classes: "border-warning/30 bg-warning/10 text-warning",
  },
  baixa: {
    label: "Baixa oportunidade",
    dot: "🔴",
    classes: "border-destructive/30 bg-destructive/10 text-destructive",
  },
};

export function LeadScoreBadge({
  score,
  bucket,
}: {
  score: number;
  bucket: LeadScoreBucket;
}) {
  const config = BUCKET_CONFIG[bucket];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        config.classes,
      )}
      title={config.label}
    >
      <span aria-hidden>{config.dot}</span>
      {score}/100
    </span>
  );
}
