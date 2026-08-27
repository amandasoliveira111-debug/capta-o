"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CRM_STATUS_LABELS } from "@/lib/constants/copy";
import { ESTADOS, nomeDoEstado } from "@/lib/locations/estados-cidades-bairros";

const PERIODO_OPCOES = [
  { value: "todos", label: "Todos os períodos" },
  { value: "7", label: "Últimos 7 dias" },
  { value: "30", label: "Últimos 30 dias" },
];
const PERIODO_LABELS: Record<string, string> = Object.fromEntries(
  PERIODO_OPCOES.map((o) => [o.value, o.label]),
);

export function LeadFiltersBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const [nicho, setNicho] = useState(searchParams.get("nicho") ?? "");
  const [local, setLocal] = useState(searchParams.get("local") ?? "");

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "todos") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  function handleTextSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (nicho) params.set("nicho", nicho);
    else params.delete("nicho");
    if (local) params.set("local", local);
    else params.delete("local");
    router.push(`${pathname}?${params.toString()}`);
  }

  const hasFilters = searchParams.toString().length > 0;

  return (
    <form
      onSubmit={handleTextSubmit}
      className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-4"
    >
      <div className="min-w-[160px] flex-1 space-y-1">
        <label className="text-xs text-muted-foreground">Nicho</label>
        <Input
          value={nicho}
          onChange={(e) => setNicho(e.target.value)}
          placeholder="Ex.: Restaurante"
        />
      </div>

      <div className="min-w-[160px] flex-1 space-y-1">
        <label className="text-xs text-muted-foreground">Cidade ou bairro</label>
        <Input
          value={local}
          onChange={(e) => setLocal(e.target.value)}
          placeholder="Ex.: Mooca"
        />
      </div>

      <div className="min-w-[160px] space-y-1">
        <label className="text-xs text-muted-foreground">Estado</label>
        <Select
          value={searchParams.get("estado") ?? "todos"}
          onValueChange={(v) => updateParam("estado", v)}
        >
          <SelectTrigger className="w-full">
            <SelectValue>
              {(v: string) => (v === "todos" ? "Todos os estados" : nomeDoEstado(v))}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os estados</SelectItem>
            {ESTADOS.map((e) => (
              <SelectItem key={e.uf} value={e.uf}>
                {e.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-w-[170px] space-y-1">
        <label className="text-xs text-muted-foreground">Status de contato</label>
        <Select
          value={searchParams.get("crm") ?? "todos"}
          onValueChange={(v) => updateParam("crm", v)}
        >
          <SelectTrigger className="w-full">
            <SelectValue>
              {(v: string) => (v === "todos" ? "Todos os status" : CRM_STATUS_LABELS[v] ?? v)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os status</SelectItem>
            {Object.entries(CRM_STATUS_LABELS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-w-[160px] space-y-1">
        <label className="text-xs text-muted-foreground">Data</label>
        <Select
          value={searchParams.get("periodo") ?? "todos"}
          onValueChange={(v) => updateParam("periodo", v)}
        >
          <SelectTrigger className="w-full">
            <SelectValue>{(v: string) => PERIODO_LABELS[v] ?? v}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {PERIODO_OPCOES.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button type="submit" size="sm">
          Filtrar
        </Button>
        {hasFilters && (
          <Button type="button" variant="ghost" size="sm" onClick={() => router.push(pathname)}>
            Limpar
          </Button>
        )}
      </div>
    </form>
  );
}
