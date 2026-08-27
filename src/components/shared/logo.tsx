import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-heading font-semibold tracking-tight",
        className,
      )}
    >
      <span aria-hidden className="text-glow">🦈</span>
      <span>
        CKS<span className="text-primary">.</span>
      </span>
    </span>
  );
}
