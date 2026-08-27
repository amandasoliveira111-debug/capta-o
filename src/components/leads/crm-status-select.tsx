"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateCrmStatusAction } from "@/lib/actions/lead-actions";
import { CRM_STATUS_LABELS } from "@/lib/constants/copy";
import type { CrmStatus } from "@/types/database";

const CRM_ORDER: CrmStatus[] = [
  "novo",
  "contato_realizado",
  "respondeu",
  "interessado",
  "proposta_enviada",
  "cliente",
  "sem_interesse",
];

export function CrmStatusSelect({
  leadId,
  initialStatus,
}: {
  leadId: string;
  initialStatus: CrmStatus;
}) {
  const [status, setStatus] = useState<CrmStatus>(initialStatus);
  const [, startTransition] = useTransition();

  function handleChange(value: CrmStatus | null) {
    if (!value) return;
    const previous = status;
    const next = value;
    setStatus(next);
    startTransition(async () => {
      const result = await updateCrmStatusAction(leadId, next);
      if (!result.success) {
        setStatus(previous);
        toast.error(result.error ?? "Não foi possível atualizar o status.");
      }
    });
  }

  return (
    <Select value={status} onValueChange={handleChange}>
      <SelectTrigger size="sm" className="w-full">
        <SelectValue>{(v: CrmStatus) => CRM_STATUS_LABELS[v] ?? v}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {CRM_ORDER.map((value) => (
          <SelectItem key={value} value={value}>
            {CRM_STATUS_LABELS[value]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
