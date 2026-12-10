export type Brand = {
  name: string;
  countryCode: string;
  logo: string;
};

export const BRANDS: Brand[] = [
  { name: "Ford", countryCode: "US", logo: "/brands/ford.svg" },
  { name: "Chevrolet", countryCode: "US", logo: "/brands/chevrolet.svg" },
  { name: "Cadillac", countryCode: "US", logo: "/brands/cadillac.svg" },
  { name: "Chrysler", countryCode: "US", logo: "/brands/chrysler.svg" },
  { name: "Dodge", countryCode: "US", logo: "/brands/dodge.svg" },
  { name: "Jeep", countryCode: "US", logo: "/brands/jeep.svg" },
  { name: "Lincoln", countryCode: "US", logo: "/brands/lincoln.svg" },
  { name: "Pontiac", countryCode: "US", logo: "/brands/pontiac.svg" },
  { name: "Plymouth", countryCode: "US", logo: "/brands/plymouth.svg" },
  { name: "Buick", countryCode: "US", logo: "/brands/buick.svg" },
  { name: "Audi", countryCode: "DE", logo: "/brands/audi.svg" },
  { name: "BMW", countryCode: "DE", logo: "/brands/bmw.svg" },
  { name: "Mercedes-Benz", countryCode: "DE", logo: "/brands/mercedes-benz.svg" },
  { name: "Opel", countryCode: "DE", logo: "/brands/opel.svg" },
  { name: "Porsche", countryCode: "DE", logo: "/brands/porsche.svg" },
  { name: "Volkswagen", countryCode: "DE", logo: "/brands/volkswagen.svg" },
  { name: "Goggomobil", countryCode: "DE", logo: "/brands/goggomobil.svg" },
  { name: "Bugatti", countryCode: "FR", logo: "/brands/bugatti.svg" },
  { name: "Citroën", countryCode: "FR", logo: "/brands/citroen.svg" },
  { name: "Peugeot", countryCode: "FR", logo: "/brands/peugeot.svg" },
  { name: "Renault", countryCode: "FR", logo: "/brands/renault.svg" },
  { name: "Simca", countryCode: "FR", logo: "/brands/simca.svg" },
  { name: "Honda", countryCode: "JP", logo: "/brands/honda.svg" },
  { name: "Mazda", countryCode: "JP", logo: "/brands/mazda.svg" },
  { name: "Mitsubishi", countryCode: "JP", logo: "/brands/mitsubishi.svg" },
  { name: "Nissan", countryCode: "JP", logo: "/brands/nissan.svg" },
  { name: "Datsun", countryCode: "JP", logo: "/brands/datsun.svg" },
  { name: "Subaru", countryCode: "JP", logo: "/brands/subaru.svg" },
  { name: "Toyota", countryCode: "JP", logo: "/brands/toyota.svg" },
  { name: "Suzuki", countryCode: "JP", logo: "/brands/suzuki.svg" },
  { name: "Ferrari", countryCode: "IT", logo: "/brands/ferrari.svg" },
  { name: "Fiat", countryCode: "IT", logo: "/brands/fiat.svg" },
  { name: "Lamborghini", countryCode: "IT", logo: "/brands/lamborghini.svg" },
  { name: "Austin", countryCode: "GB", logo: "/brands/austin.svg" },
  { name: "MINI", countryCode: "GB", logo: "/brands/mini.svg" },
  { name: "Rolls-Royce", countryCode: "GB", logo: "/brands/rolls-royce.svg" },
  { name: "Volvo", countryCode: "SE", logo: "/brands/volvo.svg" },
  { name: "SEAT", countryCode: "ES", logo: "/brands/seat.svg" },
  { name: "Zastava", countryCode: "YU", logo: "/brands/zastava.svg" },
];

const aliases: Record<string, string> = {
  chevy: "Chevrolet",
  vw: "Volkswagen",
  mercedes: "Mercedes-Benz",
  "mercedes benz": "Mercedes-Benz",
  mb: "Mercedes-Benz",
  citroen: "Citroën",
  "rolls royce": "Rolls-Royce",
  rollsroyce: "Rolls-Royce",
  mini: "MINI",
  seat: "SEAT",
  goggomobile: "Goggomobil",
};

function fold(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const byFold = new Map<string, Brand>();
for (const brand of BRANDS) byFold.set(fold(brand.name), brand);
for (const [alias, name] of Object.entries(aliases)) {
  const brand = BRANDS.find((item) => item.name === name);
  if (brand) byFold.set(fold(alias), brand);
}

export function findBrand(value: string): Brand | undefined {
  return byFold.get(fold(value));
}
