import { getSettings } from "@/lib/settings";
import { HomeLink, TransitionLink } from "@/components/site/TransitionLink";

export function SiteHeader() {
  const settings = getSettings();
  return (
    <header className="topbar">
      <HomeLink>
        <img className="mark-classic" src="/brand/classiccars.png" alt="ClassicCars.cl" />
      </HomeLink>
      <nav className="topnav">
        <HomeLink>Exhibición</HomeLink>
        <TransitionLink href="/results" types={["nav-fade"]}>
          Resultados
        </TransitionLink>
      </nav>
      <img className="mark-stories" src="/brand/historias.png" alt={`${settings.eventTitle} en autoCity`} />
    </header>
  );
}
