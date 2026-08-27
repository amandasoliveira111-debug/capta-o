import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = { title: "Redefinir senha — CKS" };

export default function RedefinirSenhaPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="font-heading text-xl font-semibold text-foreground">
          Redefinir senha
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Escolha uma nova senha para sua conta.</p>
      </div>
      <ResetPasswordForm />
    </div>
  );
}
