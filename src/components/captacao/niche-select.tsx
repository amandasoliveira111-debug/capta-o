"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NICHOS } from "@/lib/constants/nichos";

const OUTRO_VALUE = "__outro__";

export function NicheSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const presetLabels = NICHOS.map((n) => n.label);
  const isPreset = presetLabels.includes(value);
  const [mode, setMode] = useState<"preset" | "custom">(
    value && !isPreset ? "custom" : "preset",
  );
  const [customValue, setCustomValue] = useState(mode === "custom" ? value : "");

  function handleSelectChange(selectedValue: string | null) {
    const selected = selectedValue ?? "";
    if (selected === OUTRO_VALUE) {
      setMode("custom");
      onChange(customValue);
      return;
    }
    setMode("preset");
    onChange(selected);
  }

  return (
    <div className="space-y-1.5">
      <Label>Nicho</Label>
      <Select
        value={mode === "custom" ? OUTRO_VALUE : value}
        onValueChange={handleSelectChange}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Selecione um nicho">
            {(v: string | null) =>
              !v ? "Selecione um nicho" : v === OUTRO_VALUE ? "Outro (digite)" : v
            }
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {NICHOS.filter((n) => n.label !== "Outros").map((n) => (
            <SelectItem key={n.label} value={n.label}>
              {n.label}
            </SelectItem>
          ))}
          <SelectItem value={OUTRO_VALUE}>Outro (digite)</SelectItem>
        </SelectContent>
      </Select>

      {mode === "custom" && (
        <Input
          autoFocus
          value={customValue}
          onChange={(e) => {
            setCustomValue(e.target.value);
            onChange(e.target.value);
          }}
          placeholder="Ex.: Clínicas veterinárias"
        />
      )}
    </div>
  );
}
