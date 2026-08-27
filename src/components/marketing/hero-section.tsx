import Link from "next/link";
import { GlowButton } from "@/components/shared/glow-button";
import { Button } from "@/components/ui/button";
import { LANDING } from "@/lib/constants/copy";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-grid-faint">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground">
          🦈 Prospecção inteligente para quem vende sites
        </span>
        <h1 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-6xl">
          {LANDING.hero.titulo}
        </h1>
        <p className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
          {LANDING.hero.subtitulo}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <GlowButton
            size="lg"
            className="px-8 text-base"
            nativeButton={false}
            render={<Link href="/signup" />}
          >
            {LANDING.hero.ctaPrimario}
          </GlowButton>
          <Button
            variant="outline"
            size="lg"
            className="px-8 text-base"
            nativeButton={false}
            render={<Link href="#como-funciona" />}
          >
            {LANDING.hero.ctaSecundario}
          </Button>
        </div>
      </div>
    </section>
  );
}
