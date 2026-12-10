export type RegionKey = "north-america" | "south-america" | "europe" | "east-asia" | "oceania";

export type Country = {
  code: string;
  name: string;
  region: string;
  regionKey: RegionKey;
};

export const COUNTRIES: Country[] = [
  { code: "US", name: "Estados Unidos", region: "AMÉRICA DEL NORTE", regionKey: "north-america" },
  { code: "CA", name: "Canadá", region: "AMÉRICA DEL NORTE", regionKey: "north-america" },
  { code: "MX", name: "México", region: "AMÉRICA DEL NORTE", regionKey: "north-america" },
  { code: "AR", name: "Argentina", region: "AMÉRICA DEL SUR", regionKey: "south-america" },
  { code: "BR", name: "Brasil", region: "AMÉRICA DEL SUR", regionKey: "south-america" },
  { code: "CL", name: "Chile", region: "AMÉRICA DEL SUR", regionKey: "south-america" },
  { code: "DE", name: "Alemania", region: "EUROPA", regionKey: "europe" },
  { code: "IT", name: "Italia", region: "EUROPA", regionKey: "europe" },
  { code: "FR", name: "Francia", region: "EUROPA", regionKey: "europe" },
  { code: "GB", name: "Reino Unido", region: "EUROPA", regionKey: "europe" },
  { code: "SE", name: "Suecia", region: "EUROPA", regionKey: "europe" },
  { code: "ES", name: "España", region: "EUROPA", regionKey: "europe" },
  { code: "YU", name: "Yugoslavia", region: "EUROPA", regionKey: "europe" },
  { code: "PT", name: "Portugal", region: "EUROPA", regionKey: "europe" },
  { code: "NL", name: "Países Bajos", region: "EUROPA", regionKey: "europe" },
  { code: "BE", name: "Bélgica", region: "EUROPA", regionKey: "europe" },
  { code: "AT", name: "Austria", region: "EUROPA", regionKey: "europe" },
  { code: "CH", name: "Suiza", region: "EUROPA", regionKey: "europe" },
  { code: "JP", name: "Japón", region: "ASIA ORIENTAL", regionKey: "east-asia" },
  { code: "KR", name: "Corea del Sur", region: "ASIA ORIENTAL", regionKey: "east-asia" },
  { code: "AU", name: "Australia", region: "OCEANÍA", regionKey: "oceania" },
  { code: "NZ", name: "Nueva Zelanda", region: "OCEANÍA", regionKey: "oceania" },
];

const byCode = new Map(COUNTRIES.map((country) => [country.code, country]));

const aliases: Record<string, string> = {
  usa: "US",
  eeuu: "US",
  "estados unidos": "US",
  "united states": "US",
  "united states of america": "US",
  canada: "CA",
  mexico: "MX",
  argentina: "AR",
  brasil: "BR",
  brazil: "BR",
  chile: "CL",
  alemania: "DE",
  germany: "DE",
  deutschland: "DE",
  italia: "IT",
  italy: "IT",
  francia: "FR",
  france: "FR",
  "reino unido": "GB",
  uk: "GB",
  "u k": "GB",
  inglaterra: "GB",
  england: "GB",
  "great britain": "GB",
  "united kingdom": "GB",
  suecia: "SE",
  sweden: "SE",
  espana: "ES",
  spain: "ES",
  yugoslavia: "YU",
  yugoeslavia: "YU",
  portugal: "PT",
  "paises bajos": "NL",
  holanda: "NL",
  netherlands: "NL",
  holland: "NL",
  belgica: "BE",
  belgium: "BE",
  austria: "AT",
  suiza: "CH",
  switzerland: "CH",
  japon: "JP",
  japan: "JP",
  "corea del sur": "KR",
  corea: "KR",
  "south korea": "KR",
  korea: "KR",
  australia: "AU",
  "nueva zelanda": "NZ",
  "new zealand": "NZ",
};

function fold(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, " ");
}

export function getCountry(code: string | null | undefined): Country | undefined {
  if (!code) return undefined;
  return byCode.get(code.trim().toUpperCase());
}

export function resolveCountry(value: string | null | undefined): Country | undefined {
  if (!value) return undefined;
  const direct = byCode.get(value.trim().toUpperCase());
  if (direct) return direct;
  const alias = aliases[fold(value)];
  return alias ? byCode.get(alias) : undefined;
}

export function countryCodes() {
  return COUNTRIES.map((country) => country.code).join(", ");
}
