"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { leadNotesSchema, leadCrmStatusSchema } from "@/lib/validators/schemas";
import type { CrmStatus } from "@/types/database";

export interface ActionResult {
  success: boolean;
  error?: string;
}

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

export async function toggleFavoriteAction(
  leadId: string,
  isFavorito: boolean,
): Promise<ActionResult> {
  const { supabase, user } = await requireUser();
  if (!user) return { success: false, error: "Sessão expirada." };

  const { error } = await supabase
    .from("leads")
    .update({ is_favorito: isFavorito })
    .eq("id", leadId)
    .eq("user_id", user.id);

  if (error) return { success: false, error: "Não foi possível salvar o favorito." };

  revalidatePath("/leads");
  revalidatePath("/favoritos");
  return { success: true };
}

export async function updateCrmStatusAction(
  leadId: string,
  crmStatus: CrmStatus,
): Promise<ActionResult> {
  const parsed = leadCrmStatusSchema.safeParse({ leadId, crmStatus });
  if (!parsed.success) {
    return { success: false, error: "Status inválido." };
  }

  const { supabase, user } = await requireUser();
  if (!user) return { success: false, error: "Sessão expirada." };

  const { error } = await supabase
    .from("leads")
    .update({ crm_status: crmStatus })
    .eq("id", leadId)
    .eq("user_id", user.id);

  if (error) return { success: false, error: "Não foi possível atualizar o status." };

  revalidatePath("/leads");
  revalidatePath("/favoritos");
  return { success: true };
}

export async function updateLeadNotesAction(
  leadId: string,
  notes: string,
): Promise<ActionResult> {
  const parsed = leadNotesSchema.safeParse({ leadId, notes });
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Nota inválida." };
  }

  const { supabase, user } = await requireUser();
  if (!user) return { success: false, error: "Sessão expirada." };

  const { error } = await supabase
    .from("leads")
    .update({ notes: parsed.data.notes })
    .eq("id", leadId)
    .eq("user_id", user.id);

  if (error) return { success: false, error: "Não foi possível salvar a nota." };

  return { success: true };
}
