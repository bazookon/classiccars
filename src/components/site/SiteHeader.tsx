import { getSettings } from "@/lib/settings";

export function SiteHeader() {
  const settings = getSettings();
  return (
    <header className="topbar">
      <a href="/">
        <img className="mark-classic" src="/brand/classiccars.png" alt="ClassicCars.cl" />
      </a>
      <nav className="topnav">
        <a href="/">Exhibición</a>
        <a href="/results">Resultados</a>
      </nav>
      <img className="mark-stories" src="/brand/historias.png" alt={`${settings.eventTitle} en autoCity`} />
    </header>
  );
}
