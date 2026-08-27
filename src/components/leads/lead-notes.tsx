"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import { updateLeadNotesAction } from "@/lib/actions/lead-actions";

export function LeadNotes({ leadId, initialNotes }: { leadId: string; initialNotes: string }) {
  const [notes, setNotes] = useState(initialNotes);
  const [saving, setSaving] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setSaving(true);
      const result = await updateLeadNotesAction(leadId, notes);
      setSaving(false);
      if (!result.success) {
        toast.error(result.error ?? "Não foi possível salvar a nota.");
      }
    }, 800);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notes]);

  return (
    <div className="space-y-1">
      <Textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Ex.: Entrar em contato novamente sexta-feira."
        className="min-h-16 resize-none text-sm"
      />
      {saving && <p className="text-[11px] text-muted-foreground">Salvando...</p>}
    </div>
  );
}
