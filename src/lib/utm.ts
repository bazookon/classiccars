export type UtmSource = "inicio" | "resultados" | "ficha";
export type UtmMedium = "vista" | "voto";
export type UtmContent = "foto" | "ver-mas" | "ranking" | "boton";

export function utmQuery(input: {
  source: UtmSource;
  medium: UtmMedium;
  campaign: string;
  content: UtmContent;
}) {
  return new URLSearchParams({
    utm_source: input.source,
    utm_medium: input.medium,
    utm_campaign: input.campaign,
    utm_content: input.content,
  }).toString();
}

export function fichaHref(slug: string, source: "inicio" | "resultados", content: "foto" | "ver-mas" | "ranking") {
  return `/vehicles/${slug}?${utmQuery({ source, medium: "vista", campaign: slug, content })}`;
}

type UmamiProps = Record<string, unknown>;

type UmamiTracker = {
  track: (payload: (props: UmamiProps) => UmamiProps) => void;
};

function tracker(): UmamiTracker | null {
  if (typeof window === "undefined") return null;
  const umami = (window as Window & { umami?: UmamiTracker }).umami;
  if (!umami || typeof umami.track !== "function") return null;
  return umami;
}

// Voting stays on the same page, so the hit has to carry the UTM query itself.
export function trackVote(slug: string, source: "inicio" | "ficha") {
  const umami = tracker();
  if (!umami) return;
  const query = utmQuery({ source, medium: "voto", campaign: slug, content: "boton" });
  umami.track((props) => ({
    ...props,
    name: "voto",
    url: `${window.location.pathname}?${query}`,
    data: { vehiculo: slug, lugar: source },
  }));
}
