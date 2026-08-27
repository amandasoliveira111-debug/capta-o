"use client";

import { useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ESTADOS,
  cidadesDoEstado,
  bairrosDaCidade,
  nomeDoEstado,
} from "@/lib/locations/estados-cidades-bairros";

interface LocationSelectProps {
  estado: string;
  cidade: string;
  bairro: string;
  onEstadoChange: (uf: string) => void;
  onCidadeChange: (cidade: string) => void;
  onBairroChange: (bairro: string) => void;
}

export function LocationSelect({
  estado,
  cidade,
  bairro,
  onEstadoChange,
  onCidadeChange,
  onBairroChange,
}: LocationSelectProps) {
  const cidades = useMemo(() => cidadesDoEstado(estado), [estado]);
  const bairros = useMemo(() => bairrosDaCidade(estado, cidade), [estado, cidade]);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="space-y-1.5">
        <Label>Estado</Label>
        <Select value={estado} onValueChange={(v) => onEstadoChange(v ?? "")}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Selecione">
              {(v: string | null) => (v ? nomeDoEstado(v) : "Selecione")}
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
      </div>

      <div className="space-y-1.5">
        <Label>Cidade</Label>
        <Select value={cidade} onValueChange={(v) => onCidadeChange(v ?? "")} disabled={!estado}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder={estado ? "Selecione" : "Escolha o estado"} />
          </SelectTrigger>
          <SelectContent>
            {cidades.map((c) => (
              <SelectItem key={c.nome} value={c.nome}>
                {c.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label>Bairro</Label>
        {bairros.length > 0 ? (
          <Select value={bairro} onValueChange={(v) => onBairroChange(v ?? "")} disabled={!cidade}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder={cidade ? "Todos" : "Escolha a cidade"} />
            </SelectTrigger>
            <SelectContent>
              {bairros.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Input
            value={bairro}
            onChange={(e) => onBairroChange(e.target.value)}
            placeholder={cidade ? "Digite o bairro (opcional)" : "Escolha a cidade"}
            disabled={!cidade}
          />
        )}
      </div>
    </div>
  );
}
