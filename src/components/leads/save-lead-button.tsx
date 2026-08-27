"use client";

import { useState, useTransition } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { toggleFavoriteAction } from "@/lib/actions/lead-actions";
import { cn } from "@/lib/utils";

export function SaveLeadButton({
  leadId,
  initialFavorito,
}: {
  leadId: string;
  initialFavorito: boolean;
}) {
  const [favorito, setFavorito] = useState(initialFavorito);
  const [pending, startTransition] = useTransition();

  function handleClick() {
    const next = !favorito;
    setFavorito(next);
    startTransition(async () => {
      const result = await toggleFavoriteAction(leadId, next);
      if (!result.success) {
        setFavorito(!next);
        toast.error(result.error ?? "Não foi possível salvar o lead.");
      }
    });
  }

  return (
    <Button
      size="sm"
      variant="ghost"
      onClick={handleClick}
      disabled={pending}
      aria-pressed={favorito}
      aria-label={favorito ? "Remover dos favoritos" : "Salvar lead"}
    >
      <Star
        className={cn(
          "size-4",
          favorito ? "fill-primary text-primary" : "text-muted-foreground",
        )}
      />
      {favorito ? "Salvo" : "Salvar lead"}
    </Button>
  );
}
