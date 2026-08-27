import { AlertTriangle } from "lucide-react";
import type { SiteStatus } from "@/lib/detection/website-detector";
import { MICROCOPY } from "@/lib/constants/copy";
import { cn } from "@/lib/utils";

export function SiteStatusBadge({ status }: { status: SiteStatus }) {
  if (status === "NEEDS_VERIFICATION") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-xs font-medium text-warning",
        )}
      >
        <AlertTriangle className="size-3.5" />
        {MICROCOPY.badgeVerificacao}
      </span>
    );
  }

  // NO_SITE — HAS_SITE nunca chega a ser renderizado (filtrado antes).
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
      {MICROCOPY.badgeOportunidade}
    </span>
  );
}
