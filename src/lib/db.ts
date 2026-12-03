import fs from "node:fs";
import { createRequire } from "node:module";
import { blazerInput, mustangInput } from "./samples";
import { databaseFile, dataDir, uploadsDir } from "./paths";
import type { VehicleInput } from "./types";
import { vehicleSlug } from "./slug";

type Statement = {
  get(...params: Array<string | number | null>): unknown;
  all(...params: Array<string | number | null>): unknown[];
  run(...params: Array<string | number | null>): unknown;
};

type SqlDatabase = {
  exec(sql: string): void;
  prepare(sql: string): Statement;
};

const globalDb = globalThis as unknown as { classiccarsDb?: SqlDatabase };

function openDatabase(filename: string): SqlDatabase {
  const require = createRequire(import.meta.url);
  // Next starts on Node, where node:sqlite is built in. Bun's test runner uses bun:sqlite.
  if (process.versions.bun) {
    const { Database } = require("bun:sqlite") as { Database: new (file: string) => SqlDatabase };
    return new Database(filename);
  }
  const { DatabaseSync } = require("node:sqlite") as { DatabaseSync: new (file: string) => SqlDatabase };
  return new DatabaseSync(filename);
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS vehicles (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  published INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  owner TEXT NOT NULL DEFAULT '',
  unit_label TEXT NOT NULL DEFAULT '',
  photo_path TEXT,
  brand_logo_path TEXT,
  country_code TEXT NOT NULL,
  overview TEXT NOT NULL DEFAULT '',
  legacy TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  origin TEXT NOT NULL DEFAULT '',
  manufacturer TEXT NOT NULL DEFAULT '',
  vehicle_type TEXT NOT NULL DEFAULT '',
  body_style TEXT NOT NULL DEFAULT '',
  seats TEXT NOT NULL DEFAULT '',
  drivetrain TEXT NOT NULL DEFAULT '',
  engine TEXT NOT NULL DEFAULT '',
  displacement TEXT NOT NULL DEFAULT '',
  power TEXT NOT NULL DEFAULT '',
  transmission TEXT NOT NULL DEFAULT '',
  production TEXT NOT NULL DEFAULT '',
  wheelbase TEXT NOT NULL DEFAULT '',
  height TEXT NOT NULL DEFAULT '',
  weight TEXT NOT NULL DEFAULT '',
  top_speed TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS votes (
  voter_id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_votes_vehicle ON votes(vehicle_id);
`;

const DEFAULT_SETTINGS: Record<string, string> = {
  event_title: "Historias de Autos",
  event_subtitle: "Vota por el auto de la exhibición",
  event_place: "autoCity",
  event_date: "",
  voting_open: "0",
  show_results: "0",
  event_code: "",
  seeded: "0",
};

function insertSample(database: SqlDatabase, input: VehicleInput, now: string) {
  database
    .prepare(
      `INSERT INTO vehicles (
        id, slug, published, sort_order, brand, model, year, owner, unit_label,
        photo_path, brand_logo_path, country_code, overview, legacy, note, origin,
        manufacturer, vehicle_type, body_style, seats, drivetrain, engine, displacement,
        power, transmission, production, wheelbase, height, weight, top_speed,
        created_at, updated_at
      ) VALUES (?, ?, 0, ?, ?, ?, ?, '', '', NULL, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      crypto.randomUUID(),
      vehicleSlug(input),
      input.sortOrder,
      input.brand,
      input.model,
      input.year,
      input.countryCode,
      input.overview,
      input.legacy,
      input.note,
      input.origin,
      input.manufacturer,
      input.vehicleType,
      input.bodyStyle,
      input.seats,
      input.drivetrain,
      input.engine,
      input.displacement,
      input.power,
      input.transmission,
      input.production,
      input.wheelbase,
      input.height,
      input.weight,
      input.topSpeed,
      now,
      now,
    );
}

function seed(database: SqlDatabase) {
  const insertSetting = database.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)");
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) insertSetting.run(key, value);
  const seeded = database.prepare("SELECT value FROM settings WHERE key = 'seeded'").get() as
    | { value: string }
    | undefined;
  if (seeded?.value === "1") return;
  const count = database.prepare("SELECT COUNT(*) AS total FROM vehicles").get() as { total: number };
  if (Number(count.total) === 0) {
    const now = new Date().toISOString();
    insertSample(database, mustangInput, now);
    insertSample(database, blazerInput, now);
  }
  database.prepare("UPDATE settings SET value = '1' WHERE key = 'seeded'").run();
}

export function db() {
  if (!globalDb.classiccarsDb) {
    fs.mkdirSync(dataDir(), { recursive: true });
    fs.mkdirSync(uploadsDir(), { recursive: true });
    const database = openDatabase(databaseFile());
    database.exec("PRAGMA journal_mode = WAL;");
    database.exec("PRAGMA foreign_keys = ON;");
    database.exec("PRAGMA busy_timeout = 4000;");
    database.exec(SCHEMA);
    seed(database);
    globalDb.classiccarsDb = database;
  }
  return globalDb.classiccarsDb;
}
