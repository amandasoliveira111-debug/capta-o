import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = { title: "Criar conta — CKS" };

export default function SignupPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="font-heading text-xl font-semibold text-foreground">Criar conta</h1>
      </div>
      <SignupForm />
    </div>
  );
}
