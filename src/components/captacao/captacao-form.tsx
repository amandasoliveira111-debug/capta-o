"use client";

import { useState } from "react";
import { LocationSelect } from "@/components/captacao/location-select";
import { NicheSelect } from "@/components/captacao/niche-select";
import { ProgressOverlay } from "@/components/captacao/progress-overlay";
import { ResultsGrid } from "@/components/captacao/results-grid";
import { EmptyState } from "@/components/shared/empty-state";
import { GlowButton } from "@/components/shared/glow-button";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useCaptacaoFlow } from "@/hooks/use-captacao-flow";
import { captacaoSchema } from "@/lib/validators/schemas";
import { MICROCOPY } from "@/lib/constants/copy";
import { cn } from "@/lib/utils";

const QUANTIDADES = [10, 25, 50, 100] as const;
const STATUS_OPCOES = [
  { value: "sem_site", label: "Somente sem site" },
  { value: "com_site", label: "Com site" },
  { value: "todos", label: "Todos" },
] as const;

interface CaptacaoFormProps {
  whatsappTemplate: string;
  defaultEstado?: string;
  defaultCidade?: string;
  defaultNicho?: string;
  defaultQuantidade?: 10 | 25 | 50 | 100;
}

export function CaptacaoForm({
  whatsappTemplate,
  defaultEstado = "",
  defaultCidade = "",
  defaultNicho = "",
  defaultQuantidade = 25,
}: CaptacaoFormProps) {
  const [estado, setEstado] = useState(defaultEstado);
  const [cidade, setCidade] = useState(defaultCidade);
  const [bairro, setBairro] = useState("");
  const [nicho, setNicho] = useState(defaultNicho);
  const [quantidade, setQuantidade] = useState<10 | 25 | 50 | 100>(defaultQuantidade);
  const [statusFiltro, setStatusFiltro] = useState<"sem_site" | "com_site" | "todos">(
    "sem_site",
  );
  const [formError, setFormError] = useState<string | null>(null);

  const { state, leads, run, reset } = useCaptacaoFlow();

  function handleEstadoChange(uf: string) {
    setEstado(uf);
    setCidade("");
    setBairro("");
  }

  function handleCidadeChange(novaCidade: string) {
    setCidade(novaCidade);
    setBairro("");
  }

  async function handleSubmit() {
    const parsed = captacaoSchema.safeParse({
      estado,
      cidade,
      bairro,
      nicho,
      quantidade,
      statusFiltro,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Verifique os filtros.");
      return;
    }

    setFormError(null);
    await run(parsed.data);
  }

  if (state === "running") {
    return <ProgressOverlay />;
  }

  if (state === "done") {
    return (
      <div className="space-y-4">
        {leads.length > 0 ? (
          <ResultsGrid leads={leads} whatsappTemplate={whatsappTemplate} />
        ) : (
          <EmptyState
            icon="🦈"
            title={MICROCOPY.vazio.titulo}
            description={MICROCOPY.vazio.texto}
          />
        )}
        <Button variant="outline" onClick={reset}>
          Nova captação
        </Button>
      </div>
    );
  }

  return (
    <div id="captacao" className="space-y-5 rounded-xl border border-border bg-card p-5">
      <LocationSelect
        estado={estado}
        cidade={cidade}
        bairro={bairro}
        onEstadoChange={handleEstadoChange}
        onCidadeChange={handleCidadeChange}
        onBairroChange={setBairro}
      />

      <NicheSelect value={nicho} onChange={setNicho} />

      <div className="space-y-1.5">
        <Label>Quantidade de leads</Label>
        <div className="flex flex-wrap gap-2">
          {QUANTIDADES.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuantidade(q)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors",
                quantidade === q
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Status online</Label>
        <div className="flex flex-wrap gap-2">
          {STATUS_OPCOES.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setStatusFiltro(opt.value)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors",
                statusFiltro === opt.value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {formError && <p className="text-sm text-destructive">{formError}</p>}

      <GlowButton size="lg" className="w-full text-base" onClick={handleSubmit}>
        {MICROCOPY.cta}
      </GlowButton>
    </div>
  );
}
