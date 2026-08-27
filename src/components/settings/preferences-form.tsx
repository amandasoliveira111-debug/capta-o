"use client";

import { useMemo, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NicheSelect } from "@/components/captacao/niche-select";
import {
  preferencesSchema,
  type PreferencesInput,
} from "@/lib/validators/schemas";
import { updatePreferencesAction } from "@/lib/actions/settings-actions";
import { ESTADOS, cidadesDoEstado, nomeDoEstado } from "@/lib/locations/estados-cidades-bairros";
import { cn } from "@/lib/utils";
import type { ProfileRow } from "@/types/database";

const QUANTIDADES = [10, 25, 50, 100] as const;

export function PreferencesForm({ profile }: { profile: ProfileRow }) {
  const [submitting, setSubmitting] = useState(false);
  const { control, register, handleSubmit, watch, setValue, formState: { errors } } =
    useForm<PreferencesInput>({
      resolver: zodResolver(preferencesSchema),
      defaultValues: {
        whatsappMessageTemplate: profile.whatsapp_message_template,
        defaultQuantidade: profile.default_quantidade,
        defaultEstado: profile.default_estado ?? "",
        defaultCidade: profile.default_cidade ?? "",
        defaultNicho: profile.default_nicho ?? "",
      },
    });

  const estado = watch("defaultEstado");
  const cidades = useMemo(() => cidadesDoEstado(estado ?? ""), [estado]);

  async function onSubmit(data: PreferencesInput) {
    setSubmitting(true);
    const result = await updatePreferencesAction(data);
    setSubmitting(false);

    if (!result.success) {
      toast.error(result.error ?? "Não foi possível salvar.");
      return;
    }
    toast.success("Preferências atualizadas.");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Preferências</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="whatsappMessageTemplate">Mensagem padrão do WhatsApp</Label>
            <Textarea
              id="whatsappMessageTemplate"
              className="min-h-24"
              {...register("whatsappMessageTemplate")}
            />
            <p className="text-xs text-muted-foreground">
              Use {"{{nome}}"}, {"{{nicho}}"} e {"{{cidade}}"} para personalizar automaticamente.
            </p>
            {errors.whatsappMessageTemplate && (
              <p className="text-xs text-destructive">
                {errors.whatsappMessageTemplate.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label>Quantidade padrão de leads</Label>
            <div className="flex flex-wrap gap-2">
              {QUANTIDADES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setValue("defaultQuantidade", q)}
                  className={cn(
                    "rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors",
                    watch("defaultQuantidade") === q
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/40",
                  )}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Estado padrão</Label>
              <Controller
                control={control}
                name="defaultEstado"
                render={({ field }) => (
                  <Select
                    value={field.value || undefined}
                    onValueChange={(v) => {
                      field.onChange(v);
                      setValue("defaultCidade", "");
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Nenhum">
                        {(v: string | undefined) => (v ? nomeDoEstado(v) : "Nenhum")}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {ESTADOS.map((e) => (
                        <SelectItem key={e.uf} value={e.uf}>
                          {e.nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Cidade padrão</Label>
              <Controller
                control={control}
                name="defaultCidade"
                render={({ field }) => (
                  <Select
                    value={field.value || undefined}
                    onValueChange={field.onChange}
                    disabled={!estado}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={estado ? "Nenhuma" : "Escolha o estado"} />
                    </SelectTrigger>
                    <SelectContent>
                      {cidades.map((c) => (
                        <SelectItem key={c.nome} value={c.nome}>
                          {c.nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <Controller
            control={control}
            name="defaultNicho"
            render={({ field }) => (
              <NicheSelect value={field.value ?? ""} onChange={field.onChange} />
            )}
          />

          <Button type="submit" disabled={submitting}>
            {submitting ? "Salvando..." : "Salvar preferências"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
