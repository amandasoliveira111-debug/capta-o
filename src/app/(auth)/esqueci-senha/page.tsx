import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = { title: "Recuperar senha — CKS" };

export default function EsqueciSenhaPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="font-heading text-xl font-semibold text-foreground">
          Recuperar senha
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Informe seu e-mail e enviaremos um link de recuperação.
        </p>
      </div>
      <ForgotPasswordForm />
    </div>
  );
}
