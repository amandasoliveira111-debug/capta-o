"use client";

import { MapPin } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SiteStatusBadge } from "@/components/leads/site-status-badge";
import { LeadScoreBadge } from "@/components/leads/lead-score-badge";
import { WhatsappButton } from "@/components/leads/whatsapp-button";
import { InstagramButton } from "@/components/leads/instagram-button";
import { MapsLink } from "@/components/leads/maps-link";
import { SaveLeadButton } from "@/components/leads/save-lead-button";
import { CrmStatusSelect } from "@/components/leads/crm-status-select";
import { LeadNotes } from "@/components/leads/lead-notes";
import type { LeadRow } from "@/types/database";

export function LeadCard({
  lead,
  whatsappTemplate,
}: {
  lead: LeadRow;
  whatsappTemplate: string;
}) {
  return (
    <Card className="glow-primary-hover border border-border transition-colors hover:border-primary/30">
      <CardHeader className="pb-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-heading text-base font-semibold text-foreground">
              🦈 {lead.nome}
            </p>
            <p className="text-xs text-muted-foreground">{lead.nicho}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <SiteStatusBadge status={lead.site_status} />
            <LeadScoreBadge score={lead.lead_score} bucket={lead.lead_score_bucket} />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" />
            {[lead.bairro, `${lead.cidade}/${lead.estado}`].filter(Boolean).join(" — ")}
          </span>
          {lead.rating !== null && (
            <span className="inline-flex items-center gap-1">
              ⭐ {lead.rating.toFixed(1)}
              {lead.review_count !== null && ` — ${lead.review_count} avaliações`}
            </span>
          )}
        </div>

        {lead.descricao && (
          <p className="text-sm text-foreground/80">{lead.descricao}</p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <WhatsappButton lead={lead} template={whatsappTemplate} />
          <InstagramButton lead={lead} />
          <MapsLink lead={lead} />
          <SaveLeadButton leadId={lead.id} initialFavorito={lead.is_favorito} />
        </div>

        <div className="grid grid-cols-1 gap-2 border-t border-border pt-3 sm:grid-cols-[minmax(0,180px)_1fr]">
          <CrmStatusSelect leadId={lead.id} initialStatus={lead.crm_status} />
          <LeadNotes leadId={lead.id} initialNotes={lead.notes} />
        </div>
      </CardContent>
    </Card>
  );
}
