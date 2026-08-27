"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { profileSchema, type ProfileInput } from "@/lib/validators/schemas";
import { updateProfileAction } from "@/lib/actions/settings-actions";

export function ProfileForm({ nome, email }: { nome: string; email: string }) {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: { nome },
  });

  async function onSubmit(data: ProfileInput) {
    setSubmitting(true);
    const result = await updateProfileAction(data);
    setSubmitting(false);

    if (!result.success) {
      toast.error(result.error ?? "Não foi possível salvar.");
      return;
    }
    toast.success("Perfil atualizado.");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Perfil</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="nome">Nome</Label>
            <Input id="nome" {...register("nome")} />
            {errors.nome && <p className="text-xs text-destructive">{errors.nome.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" value={email} disabled />
          </div>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Salvando..." : "Salvar perfil"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
