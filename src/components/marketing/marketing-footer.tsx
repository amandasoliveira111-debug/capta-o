import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { GlowButton } from "@/components/shared/glow-button";
import { LANDING } from "@/lib/constants/copy";

const CURRENT_YEAR = new Date().getFullYear();

export function MarketingFooter() {
  return (
    <footer className="border-t border-border/60 py-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center sm:px-6">
        <Logo className="text-xl" />
        <p className="max-w-md text-sm text-muted-foreground">
          Seu próximo cliente pode estar no Google agora.
        </p>
        <GlowButton
          size="lg"
          className="px-8"
          nativeButton={false}
          render={<Link href="/signup" />}
        >
          {LANDING.hero.ctaPrimario}
        </GlowButton>
        <p className="mt-8 text-xs text-muted-foreground">
          © {CURRENT_YEAR} CKS — Captação Shark para Sites.
        </p>
      </div>
    </footer>
  );
}
