import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { MARCA } from "@/lib/constants/copy";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-grid-faint px-4 py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <Link href="/" className="relative mb-8">
        <Logo className="text-2xl" />
      </Link>
      <p className="relative mb-8 max-w-sm text-center text-sm text-muted-foreground">
        {MARCA.tagline}
      </p>
      <div className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-xl shadow-black/20">
        {children}
      </div>
    </div>
  );
}
