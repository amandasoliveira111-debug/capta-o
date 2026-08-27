"use client";

import { useState, useCallback } from "react";
import { toast } from "sonner";
import { runCaptacaoAction } from "@/lib/actions/captacao-actions";
import type { CaptacaoInput } from "@/lib/validators/schemas";
import type { LeadRow } from "@/types/database";

export type CaptacaoFlowState = "idle" | "running" | "done" | "error";

const MIN_PROGRESS_DISPLAY_MS = 2600;

export function useCaptacaoFlow() {
  const [state, setState] = useState<CaptacaoFlowState>("idle");
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [searchId, setSearchId] = useState<string | null>(null);

  const run = useCallback(async (input: CaptacaoInput) => {
    setState("running");
    const startedAt = Date.now();

    const result = await runCaptacaoAction(input);

    const elapsed = Date.now() - startedAt;
    const remaining = MIN_PROGRESS_DISPLAY_MS - elapsed;
    if (remaining > 0) {
      await new Promise((resolve) => setTimeout(resolve, remaining));
    }

    if (!result.success) {
      setState("error");
      toast.error(result.error ?? "Não foi possível concluir a captação.");
      return;
    }

    setLeads(result.leads ?? []);
    setSearchId(result.searchId ?? null);
    setState("done");
  }, []);

  const reset = useCallback(() => {
    setState("idle");
    setLeads([]);
    setSearchId(null);
  }, []);

  return { state, leads, searchId, run, reset };
}
