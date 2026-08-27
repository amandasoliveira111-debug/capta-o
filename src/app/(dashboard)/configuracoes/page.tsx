import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/settings/profile-form";
import { PreferencesForm } from "@/components/settings/preferences-form";
import { PasswordForm } from "@/components/settings/password-form";
import { getCurrentUserAndProfile } from "@/lib/data/current-user";

export const metadata: Metadata = { title: "Configurações — CKS" };

export default async function ConfiguracoesPage() {
  const session = await getCurrentUserAndProfile();
  if (!session) redirect("/login");

  const { profile } = session;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="font-heading text-2xl font-bold text-foreground">⚙️ Configurações</h1>
      <ProfileForm nome={profile.nome} email={profile.email ?? ""} />
      <PreferencesForm profile={profile} />
      <PasswordForm />
    </div>
  );
}
