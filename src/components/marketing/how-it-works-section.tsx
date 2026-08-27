import { LANDING } from "@/lib/constants/copy";

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
          Como funciona
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {LANDING.comoFunciona.map((passo) => (
            <div
              key={passo.numero}
              className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <span className="font-heading text-3xl font-bold text-primary/70">
                {passo.numero}
              </span>
              <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                {passo.titulo}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{passo.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
