import { BrandMark } from "@/components/site/BrandMark";
import { getSettings } from "@/lib/settings";
import { HomeLink, TransitionLink } from "@/components/site/TransitionLink";

export function SiteHeader() {
  const settings = getSettings();
  return (
    <header className="topbar">
      <HomeLink>
        <BrandMark className="mark-classic" name="classic" alt="ClassicCars.cl" sizes="120px" priority />
      </HomeLink>
      <nav className="topnav">
        <HomeLink>Exhibición</HomeLink>
        <TransitionLink href="/results" types={["nav-fade"]}>
          Resultados
        </TransitionLink>
      </nav>
      <BrandMark
        className="mark-stories"
        name="stories"
        alt={`${settings.eventTitle} en autoCity`}
        sizes="180px"
        priority
      />
    </header>
  );
}
