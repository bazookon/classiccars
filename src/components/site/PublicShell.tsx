import type { ReactNode } from "react";
import { BrandMark } from "./BrandMark";
import { SiteHeader } from "./SiteHeader";

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <footer className="site-foot">
        <i className="foot-rule" />
        <BrandMark name="classic" alt="ClassicCars.cl" sizes="220px" />
        <i className="foot-rule" />
      </footer>
    </>
  );
}
