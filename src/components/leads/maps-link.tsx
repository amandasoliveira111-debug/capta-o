import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LeadRow } from "@/types/database";

export function MapsLink({ lead }: { lead: LeadRow }) {
  if (!lead.google_maps_url) return null;

  return (
    <Button
      size="sm"
      variant="outline"
      nativeButton={false}
      render={<a href={lead.google_maps_url} target="_blank" rel="noopener noreferrer" />}
    >
      <MapPin className="size-4" />
      Google Maps
    </Button>
  );
}
