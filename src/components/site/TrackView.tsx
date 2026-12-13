"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/umami";

export function TrackView({ slug }: { slug: string }) {
  useEffect(() => {
    trackEvent("vista", { vehiculo: slug });
  }, [slug]);
  return null;
}
