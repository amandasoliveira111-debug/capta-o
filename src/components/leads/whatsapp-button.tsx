"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { interpolateTemplate } from "@/lib/whatsapp/build-wa-link";
import type { LeadRow } from "@/types/database";

export function WhatsappButton({
  lead,
  template,
}: {
  lead: LeadRow;
  template: string;
}) {
  if (!lead.telefone_normalizado) return null;

  const text = interpolateTemplate(template, {
    nome: lead.nome,
    nicho: lead.nicho,
    cidade: lead.cidade,
  });
  const href = `https://wa.me/${lead.telefone_normalizado}?text=${encodeURIComponent(text)}`;

  return (
    <Button
      size="sm"
      variant="outline"
      className="border-primary/30 text-primary hover:bg-primary/10"
      nativeButton={false}
      render={<a href={href} target="_blank" rel="noopener noreferrer" />}
    >
      <MessageCircle className="size-4" />
      WhatsApp
    </Button>
  );
}
