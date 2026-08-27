import { X, Check } from "lucide-react";
import { LANDING } from "@/lib/constants/copy";

export function DifferentiatorSection() {
  return (
    <section className="border-t border-border/60 bg-card/30 py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
          {LANDING.diferencial.tituloLinha1}
          <br />
          <span className="text-primary text-glow">{LANDING.diferencial.tituloLinha2}</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-background p-6 text-left">
            <p className="mb-4 text-sm font-medium text-muted-foreground">
              Buscadores comuns entregam
            </p>
            <ul className="space-y-3">
              {LANDING.diferencial.negativos.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground/80">
                  <X className="size-4 shrink-0 text-destructive" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-primary/30 bg-background p-6 text-left glow-primary">
            <p className="mb-4 text-sm font-medium text-primary">O CKS entrega</p>
            <ul className="space-y-3">
              {LANDING.diferencial.positivos.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <Check className="size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
