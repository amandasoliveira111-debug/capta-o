import Link from "next/link";
import { MobileNav } from "@/components/dashboard/mobile-nav";
import { Logo } from "@/components/shared/logo";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/60 bg-background/90 px-4 backdrop-blur-md md:hidden">
      <MobileNav />
      <Link href="/dashboard">
        <Logo className="text-base" />
      </Link>
    </header>
  );
}
