import { LeadCard } from "@/components/leads/lead-card";
import { MICROCOPY } from "@/lib/constants/copy";
import type { LeadRow } from "@/types/database";

export function ResultsGrid({
  leads,
  whatsappTemplate,
}: {
  leads: LeadRow[];
  whatsappTemplate: string;
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-muted-foreground">
        {MICROCOPY.resultadoEncontrado(leads.length)}
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} whatsappTemplate={whatsappTemplate} />
        ))}
      </div>
    </div>
  );
}
