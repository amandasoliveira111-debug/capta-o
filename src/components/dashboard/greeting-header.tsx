import { MICROCOPY } from "@/lib/constants/copy";

export function GreetingHeader({ nome }: { nome: string }) {
  const primeiroNome = nome.trim().split(" ")[0] || "por aqui";

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
        {MICROCOPY.saudacao(primeiroNome)}
      </h1>
      <p className="mt-1 text-muted-foreground">{MICROCOPY.saudacaoSubtitulo}</p>
    </div>
  );
}
