import { findBrand } from "./brands";
import { countryCodes, getCountry, resolveCountry } from "./countries";
import type { VehicleInput } from "./types";

export type ParseResult = { input: VehicleInput } | { error: string };

const LIMITS: Record<string, number> = {
  brand: 40,
  model: 48,
  owner: 80,
  unitLabel: 40,
  overview: 1200,
  legacy: 800,
  note: 280,
  origin: 80,
  manufacturer: 80,
  vehicleType: 80,
  bodyStyle: 80,
  seats: 20,
  drivetrain: 80,
  engine: 80,
  displacement: 40,
  power: 40,
  transmission: 80,
  production: 40,
  wheelbase: 40,
  height: 40,
  weight: 40,
  topSpeed: 40,
};

function normalizeKey(key: string) {
  return key
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function rowsFromJson(text: string): Record<string, unknown>[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("El JSON no se pudo leer.");
  }
  if (Array.isArray(data)) return data.filter(isRecord);
  if (isRecord(data) && Array.isArray(data.vehicles)) return data.vehicles.filter(isRecord);
  if (isRecord(data)) return [data];
  throw new Error("El JSON tiene que ser un auto o una lista de autos.");
}

export function parseCsv(text: string): Record<string, string>[] {
  const table: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        cell += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell);
      table.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") {
      cell += char;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    table.push(row);
  }
  const header = (table[0] ?? []).map((item) => item.trim());
  return table
    .slice(1)
    .filter((cells) => cells.some((item) => item.trim()))
    .map((cells) => {
      const record: Record<string, string> = {};
      header.forEach((key, index) => {
        if (key) record[key] = cells[index] ?? "";
      });
      return record;
    });
}

function dictionary(raw: Record<string, unknown>) {
  const dict: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw)) {
    const name = normalizeKey(key);
    if (!name) continue;
    dict[name] = value == null ? "" : String(value).trim();
  }
  return dict;
}

function pick(dict: Record<string, string>, keys: string[]) {
  for (const key of keys) {
    if (key in dict) return dict[key];
  }
  return undefined;
}

function parseBool(value: string | undefined, fallback: boolean) {
  if (value == null || value === "") return fallback;
  const folded = value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
  if (["1", "true", "yes", "y", "si", "publicado"].includes(folded)) return true;
  if (["0", "false", "no", "n"].includes(folded)) return false;
  return fallback;
}

export function rowToInput(
  raw: Record<string, unknown>,
  options: { defaultPublished: boolean; sortOrder: number },
): ParseResult {
  const dict = dictionary(raw);
  const brandText = pick(dict, ["brand", "marca"]) ?? "";
  const brand = findBrand(brandText);
  const model = pick(dict, ["model", "modelo"]) ?? "";
  const yearText = pick(dict, ["year", "anio", "ano"]);
  const countryText = pick(dict, ["country", "country_code", "pais"]) ?? "";
  const country = countryText ? resolveCountry(countryText) : brand ? getCountry(brand.countryCode) : undefined;

  if (!brandText) return { error: "Falta la marca (brand)." };
  if (!brand) return { error: `Marca no reconocida (${brandText}). Elige una del catálogo.` };
  if (!model) return { error: "Falta el modelo (model)." };
  const year = Number(String(yearText ?? "").replace(/[^\d]/g, ""));
  if (!yearText || !Number.isInteger(year) || year < 1885 || year > 2035) {
    return { error: "El año (year) tiene que estar entre 1885 y 2035." };
  }
  if (!country) {
    return { error: `País no reconocido (${countryText || "vacío"}). Usa uno de: ${countryCodes()}.` };
  }

  const sortText = pick(dict, ["sort_order", "sortorder", "orden"]);
  const sortOrder = sortText && sortText.trim() ? Number(sortText) : options.sortOrder;
  const input: VehicleInput = {
    brand: brand.name,
    model,
    year,
    countryCode: country.code,
    owner: pick(dict, ["owner", "propietario", "dueno"]) ?? "",
    unitLabel: pick(dict, ["unit", "unit_label", "unidad"]) ?? "",
    published: parseBool(pick(dict, ["published", "publicado"]), options.defaultPublished),
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : options.sortOrder,
    overview: pick(dict, ["overview", "presentacion", "presentation"]) ?? "",
    legacy: pick(dict, ["legacy", "legado"]) ?? "",
    note: pick(dict, ["note", "nota"]) ?? "",
    origin: pick(dict, ["origin", "origen"]) || country.name,
    manufacturer: pick(dict, ["manufacturer", "fabricante"]) ?? "",
    vehicleType: pick(dict, ["type", "vehicle_type", "tipo"]) ?? "",
    bodyStyle: pick(dict, ["body", "body_style", "carroceria"]) ?? "",
    seats: pick(dict, ["seats", "plazas"]) ?? "",
    drivetrain: pick(dict, ["drivetrain", "configuration", "configuracion"]) ?? "",
    engine: pick(dict, ["engine", "motor"]) ?? "",
    displacement: pick(dict, ["displacement", "cilindrada"]) ?? "",
    power: pick(dict, ["power", "potencia"]) ?? "",
    transmission: pick(dict, ["transmission", "transmision"]) ?? "",
    production: pick(dict, ["production", "produccion"]) ?? "",
    wheelbase: pick(dict, ["wheelbase", "batalla"]) ?? "",
    height: pick(dict, ["height", "altura"]) ?? "",
    weight: pick(dict, ["weight", "peso"]) ?? "",
    topSpeed: pick(dict, ["top_speed", "topspeed", "velocidad_maxima", "velocidad"]) ?? "",
  };

  for (const [field, limit] of Object.entries(LIMITS)) {
    const value = input[field as keyof VehicleInput];
    if (typeof value === "string" && value.length > limit) {
      return { error: `${field} supera ${limit} caracteres.` };
    }
  }
  return { input };
}
