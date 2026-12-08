import type { ReactNode } from "react";
import { ViewTransition } from "@/components/site/view-transition";

export function DirectionalTransition({ children }: { children: ReactNode }) {
  // The shared photo is the move from the card to the ficha. Sliding the page
  // as well stacks the old page on the new one and reads as a crossfade.
  return (
    <ViewTransition
      enter={{ "nav-fade": "fade-in", default: "none" }}
      exit={{ "nav-fade": "fade-out", default: "none" }}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  );
}
