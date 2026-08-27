import { Button } from "@/components/ui/button";
import { MICROCOPY } from "@/lib/constants/copy";
import type { LeadRow } from "@/types/database";

export function InstagramButton({ lead }: { lead: LeadRow }) {
  if (!lead.instagram_handle) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
        <span aria-hidden>📸</span>
        {MICROCOPY.instagramNaoEncontrado}
      </span>
    );
  }

  const handle = lead.instagram_handle.replace("@", "");
  const href = `https://instagram.com/${handle}`;

  return (
    <Button
      size="sm"
      variant="outline"
      nativeButton={false}
      render={<a href={href} target="_blank" rel="noopener noreferrer" />}
    >
      <span aria-hidden>📸</span>
      Instagram
    </Button>
  );
}
