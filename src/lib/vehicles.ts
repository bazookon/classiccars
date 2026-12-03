import { db } from "./db";
import { vehicleSlug } from "./slug";
import type { Vehicle, VehicleInput } from "./types";

type VehicleRow = {
  id: string;
  slug: string;
  published: number;
  sort_order: number;
  brand: string;
  model: string;
  year: number;
  owner: string;
  unit_label: string;
  photo_path: string | null;
  brand_logo_path: string | null;
  country_code: string;
  overview: string;
  legacy: string;
  note: string;
  origin: string;
  manufacturer: string;
  vehicle_type: string;
  body_style: string;
  seats: string;
  drivetrain: string;
  engine: string;
  displacement: string;
  power: string;
  transmission: string;
  production: string;
  wheelbase: string;
  height: string;
  weight: string;
  top_speed: string;
  created_at: string;
  updated_at: string;
};

function mapRow(row: VehicleRow): Vehicle {
  return {
    id: row.id,
    slug: row.slug,
    published: row.published === 1,
    sortOrder: row.sort_order,
    brand: row.brand,
    model: row.model,
    year: row.year,
    owner: row.owner,
    unitLabel: row.unit_label,
    photoPath: row.photo_path,
    brandLogoPath: row.brand_logo_path,
    countryCode: row.country_code,
    overview: row.overview,
    legacy: row.legacy,
    note: row.note,
    origin: row.origin,
    manufacturer: row.manufacturer,
    vehicleType: row.vehicle_type,
    bodyStyle: row.body_style,
    seats: row.seats,
    drivetrain: row.drivetrain,
    engine: row.engine,
    displacement: row.displacement,
    power: row.power,
    transmission: row.transmission,
    production: row.production,
    wheelbase: row.wheelbase,
    height: row.height,
    weight: row.weight,
    topSpeed: row.top_speed,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function uniqueSlug(base: string, selfId?: string) {
  let slug = base;
  let suffix = 2;
  while (true) {
    const row = db().prepare("SELECT id FROM vehicles WHERE slug = ?").get(slug) as { id: string } | undefined;
    if (!row || row.id === selfId) return slug;
    slug = `${base}-${suffix}`;
    suffix += 1;
  }
}

export function listVehicles() {
  const rows = db()
    .prepare("SELECT * FROM vehicles ORDER BY sort_order ASC, year ASC, brand COLLATE NOCASE ASC, model COLLATE NOCASE ASC")
    .all() as VehicleRow[];
  return rows.map(mapRow);
}

export function getVehicle(id: string) {
  const row = db().prepare("SELECT * FROM vehicles WHERE id = ?").get(id) as VehicleRow | undefined;
  return row ? mapRow(row) : null;
}

export function getVehicleBySlug(slug: string) {
  const row = db().prepare("SELECT * FROM vehicles WHERE slug = ?").get(slug) as VehicleRow | undefined;
  return row ? mapRow(row) : null;
}

type StoredFiles = {
  photoPath?: string | null;
  brandLogoPath?: string | null;
};

export function createVehicle(input: VehicleInput, files: StoredFiles = {}) {
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const slug = uniqueSlug(vehicleSlug(input));
  db()
    .prepare(
      `INSERT INTO vehicles (
        id, slug, published, sort_order, brand, model, year, owner, unit_label,
        photo_path, brand_logo_path, country_code, overview, legacy, note, origin,
        manufacturer, vehicle_type, body_style, seats, drivetrain, engine, displacement,
        power, transmission, production, wheelbase, height, weight, top_speed,
        created_at, updated_at
      ) VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
      )`,
    )
    .run(
      id,
      slug,
      input.published ? 1 : 0,
      input.sortOrder,
      input.brand.trim(),
      input.model.trim(),
      input.year,
      input.owner.trim(),
      input.unitLabel.trim(),
      files.photoPath ?? null,
      files.brandLogoPath ?? null,
      input.countryCode,
      input.overview.trim(),
      input.legacy.trim(),
      input.note.trim(),
      input.origin.trim(),
      input.manufacturer.trim(),
      input.vehicleType.trim(),
      input.bodyStyle.trim(),
      input.seats.trim(),
      input.drivetrain.trim(),
      input.engine.trim(),
      input.displacement.trim(),
      input.power.trim(),
      input.transmission.trim(),
      input.production.trim(),
      input.wheelbase.trim(),
      input.height.trim(),
      input.weight.trim(),
      input.topSpeed.trim(),
      now,
      now,
    );
  return getVehicle(id)!;
}

export function updateVehicle(id: string, input: VehicleInput, files: StoredFiles = {}) {
  const current = getVehicle(id);
  if (!current) return null;
  const now = new Date().toISOString();
  const slug = uniqueSlug(vehicleSlug(input), id);
  const photoPath = files.photoPath === undefined ? current.photoPath : files.photoPath;
  const brandLogoPath = files.brandLogoPath === undefined ? current.brandLogoPath : files.brandLogoPath;
  db()
    .prepare(
      `UPDATE vehicles SET
        slug = ?, published = ?, sort_order = ?, brand = ?, model = ?, year = ?, owner = ?, unit_label = ?,
        photo_path = ?, brand_logo_path = ?, country_code = ?, overview = ?, legacy = ?, note = ?, origin = ?,
        manufacturer = ?, vehicle_type = ?, body_style = ?, seats = ?, drivetrain = ?, engine = ?,
        displacement = ?, power = ?, transmission = ?, production = ?, wheelbase = ?, height = ?, weight = ?,
        top_speed = ?, updated_at = ?
      WHERE id = ?`,
    )
    .run(
      slug,
      input.published ? 1 : 0,
      input.sortOrder,
      input.brand.trim(),
      input.model.trim(),
      input.year,
      input.owner.trim(),
      input.unitLabel.trim(),
      photoPath,
      brandLogoPath,
      input.countryCode,
      input.overview.trim(),
      input.legacy.trim(),
      input.note.trim(),
      input.origin.trim(),
      input.manufacturer.trim(),
      input.vehicleType.trim(),
      input.bodyStyle.trim(),
      input.seats.trim(),
      input.drivetrain.trim(),
      input.engine.trim(),
      input.displacement.trim(),
      input.power.trim(),
      input.transmission.trim(),
      input.production.trim(),
      input.wheelbase.trim(),
      input.height.trim(),
      input.weight.trim(),
      input.topSpeed.trim(),
      now,
      id,
    );
  return getVehicle(id);
}

export function deleteVehicle(id: string) {
  const current = getVehicle(id);
  if (!current) return null;
  db().prepare("DELETE FROM vehicles WHERE id = ?").run(id);
  return current;
}

export function upsertImported(input: VehicleInput) {
  const existing = getVehicleBySlug(vehicleSlug(input));
  if (!existing) return createVehicle(input);
  return updateVehicle(existing.id, input);
}

export function countVehicles() {
  const row = db().prepare("SELECT COUNT(*) AS total, SUM(published) AS published FROM vehicles").get() as {
    total: number;
    published: number | null;
  };
  return { total: Number(row.total), published: Number(row.published ?? 0) };
}
