import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { uploadsDir } from "@/lib/paths";
import type { Vehicle } from "@/lib/types";

const CARD_WIDTH = 1200;
const CARD_HEIGHT = 630;
const CREAM = { r: 239, g: 234, b: 224, alpha: 1 };

export function shareTitle(vehicle: Vehicle) {
  return `${vehicle.brand} ${vehicle.model} ${vehicle.year}`;
}

/** One or two lines for link previews. */
export function shareDescription(vehicle: Vehicle) {
  const overview = vehicle.overview.replace(/\s+/g, " ").trim();
  if (!overview) return `${shareTitle(vehicle)}. Ficha de la exhibición Historias de Autos.`;
  if (overview.length <= 180) return overview;
  const cut = overview.slice(0, 179);
  const space = cut.lastIndexOf(" ");
  return `${(space > 80 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

export function shareImagePath(slug: string, updatedAt: string) {
  return `/vehicles/${slug}/og?v=${encodeURIComponent(updatedAt)}`;
}

/** 1200×630 card. Crawlers cannot use /api/media because robots.txt blocks /api. */
export async function shareImage(vehicle: Vehicle) {
  const photo = await readPhoto(vehicle.photoPath);
  const base = sharp({
    create: { width: CARD_WIDTH, height: CARD_HEIGHT, channels: 4, background: CREAM },
  });
  if (!photo) return base.png().toBuffer();

  const fitted = await sharp(photo)
    .resize(1040, 540, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  const meta = await sharp(fitted).metadata();
  const width = meta.width ?? 1040;
  const height = meta.height ?? 540;
  return base
    .composite([
      {
        input: fitted,
        left: Math.round((CARD_WIDTH - width) / 2),
        top: Math.round((CARD_HEIGHT - height) / 2),
      },
    ])
    .png()
    .toBuffer();
}

async function readPhoto(filename: string | null) {
  if (!filename) return null;
  const safe = path.basename(filename);
  if (!/^[0-9a-f-]{36}\.(png|jpe?g|webp|svg)$/i.test(safe)) return null;
  try {
    return await fs.readFile(path.join(uploadsDir(), safe));
  } catch {
    return null;
  }
}
