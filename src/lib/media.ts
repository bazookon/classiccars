import fs from "node:fs/promises";
import path from "node:path";
import { uploadsDir } from "./paths";

const EXTENSIONS = new Map<string, string>([
  ["image/png", "png"],
  ["image/jpeg", "jpg"],
  ["image/webp", "webp"],
  ["image/svg+xml", "svg"],
]);

function extensionFor(file: File) {
  const fromType = EXTENSIONS.get(file.type);
  if (fromType) return fromType;
  const match = file.name.toLowerCase().match(/\.(png|jpe?g|webp|svg)$/);
  if (!match) return null;
  return match[1] === "jpeg" ? "jpg" : match[1];
}

export async function storeImage(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || file.size === 0) return null;
  const extension = extensionFor(file);
  if (!extension) throw new Error("La imagen tiene que ser PNG, JPG, WEBP o SVG.");
  if (file.size > 8 * 1024 * 1024) throw new Error("La imagen supera 8 MB.");
  const filename = `${crypto.randomUUID()}.${extension}`;
  await fs.mkdir(uploadsDir(), { recursive: true });
  await fs.writeFile(path.join(uploadsDir(), filename), Buffer.from(await file.arrayBuffer()));
  return filename;
}

export async function removeImage(filename: string | null | undefined) {
  if (!filename) return;
  const safe = path.basename(filename);
  await fs.rm(path.join(uploadsDir(), safe), { force: true });
}

export function contentTypeFor(filename: string) {
  const extension = path.extname(filename).toLowerCase();
  if (extension === ".png") return "image/png";
  if (extension === ".jpg" || extension === ".jpeg") return "image/jpeg";
  if (extension === ".webp") return "image/webp";
  if (extension === ".svg") return "image/svg+xml";
  return "application/octet-stream";
}
