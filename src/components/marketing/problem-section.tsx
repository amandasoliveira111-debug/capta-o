import { LANDING } from "@/lib/constants/copy";

export function ProblemSection() {
  return (
    <section className="border-t border-border/60 bg-card/30 py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
          {LANDING.problema.titulo}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">{LANDING.problema.texto}</p>
      </div>
    </section>
  );
}
