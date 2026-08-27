"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { profileSchema, preferencesSchema } from "@/lib/validators/schemas";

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

export async function updateProfileAction(input: unknown): Promise<ActionResult> {
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  const { supabase, user } = await requireUser();
  if (!user) return { success: false, error: "Sessão expirada." };

  const { error } = await supabase
    .from("profiles")
    .update({ nome: parsed.data.nome })
    .eq("id", user.id);

  if (error) return { success: false, error: "Não foi possível salvar o perfil." };

  revalidatePath("/configuracoes");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function updatePreferencesAction(input: unknown): Promise<ActionResult> {
  const parsed = preferencesSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  const { supabase, user } = await requireUser();
  if (!user) return { success: false, error: "Sessão expirada." };

  const { error } = await supabase
    .from("profiles")
    .update({
      whatsapp_message_template: parsed.data.whatsappMessageTemplate,
      default_quantidade: parsed.data.defaultQuantidade,
      default_estado: parsed.data.defaultEstado || null,
      default_cidade: parsed.data.defaultCidade || null,
      default_nicho: parsed.data.defaultNicho || null,
    })
    .eq("id", user.id);

  if (error) return { success: false, error: "Não foi possível salvar as preferências." };

  revalidatePath("/configuracoes");
  return { success: true };
}
