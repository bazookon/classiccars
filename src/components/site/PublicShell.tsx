import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <footer className="site-foot">
        <i className="foot-rule" />
        <img src="/brand/classiccars.png" alt="ClassicCars.cl" />
        <i className="foot-rule" />
      </footer>
    </>
  );
}
