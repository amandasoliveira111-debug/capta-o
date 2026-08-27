import { createClient } from "@/lib/supabase/server";
import type { ProfileRow } from "@/types/database";

export async function getCurrentUserAndProfile(): Promise<{
  userId: string;
  profile: ProfileRow;
} | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) return null;

  return { userId: user.id, profile };
}
