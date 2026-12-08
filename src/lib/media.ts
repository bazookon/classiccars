import fs from "node:fs/promises";
import fsSync from "node:fs";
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

export type ImageSize = { width: number; height: number };

/** Width and height from the file header. The card and the ficha use this so both show the same crop. */
export function readImageSize(bytes: Uint8Array): ImageSize | null {
  if (bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    return positiveSize(view.getUint32(16), view.getUint32(20));
  }
  if (bytes.length >= 30 && ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") {
    return readWebpSize(bytes);
  }
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) return readJpegSize(bytes);
  if (ascii(bytes, 0, 5) === "<svg" || ascii(bytes, 0, 5) === "<?xml") return readSvgSize(bytes);
  return null;
}

export function imageSize(filename: string | null | undefined): ImageSize | null {
  if (!filename) return null;
  const safe = path.basename(filename);
  let fd: number | undefined;
  try {
    fd = fsSync.openSync(path.join(uploadsDir(), safe), "r");
    const buf = Buffer.alloc(512 * 1024);
    const read = fsSync.readSync(fd, buf, 0, buf.length, 0);
    return readImageSize(buf.subarray(0, read));
  } catch {
    return null;
  } finally {
    if (fd !== undefined) fsSync.closeSync(fd);
  }
}

function positiveSize(width: number, height: number): ImageSize | null {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) return null;
  return { width: Math.round(width), height: Math.round(height) };
}

function ascii(bytes: Uint8Array, start: number, end: number) {
  if (bytes.length < end) return "";
  let text = "";
  for (let i = start; i < end; i++) text += String.fromCharCode(bytes[i]);
  return text;
}

function readWebpSize(bytes: Uint8Array): ImageSize | null {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const chunk = ascii(bytes, 12, 16);
  if (chunk === "VP8X" && bytes.length >= 30) {
    const width = 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16));
    const height = 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16));
    return positiveSize(width, height);
  }
  if (chunk === "VP8 " && bytes.length >= 30 && bytes[23] === 0x9d && bytes[24] === 0x01 && bytes[25] === 0x2a) {
    return positiveSize(view.getUint16(26, true) & 0x3fff, view.getUint16(28, true) & 0x3fff);
  }
  if (chunk === "VP8L" && bytes.length >= 25 && bytes[20] === 0x2f) {
    const bits = view.getUint32(21, true);
    return positiveSize((bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1);
  }
  return null;
}

function readJpegSize(bytes: Uint8Array): ImageSize | null {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 2;
  while (offset + 8 < bytes.length) {
    if (bytes[offset] !== 0xff) return null;
    const marker = bytes[offset + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      offset += 2;
      continue;
    }
    const length = view.getUint16(offset + 2);
    if (length < 2 || offset + 2 + length > bytes.length) return null;
    if (marker >= 0xc0 && marker <= 0xc2) {
      return positiveSize(view.getUint16(offset + 7), view.getUint16(offset + 5));
    }
    offset += 2 + length;
  }
  return null;
}

function readSvgSize(bytes: Uint8Array): ImageSize | null {
  const text = new TextDecoder().decode(bytes.subarray(0, Math.min(bytes.length, 4000)));
  const viewBox = text.match(/viewBox=["']\s*[\d.]+\s+[\d.]+\s+([\d.]+)\s+([\d.]+)/i);
  if (viewBox) return positiveSize(Number(viewBox[1]), Number(viewBox[2]));
  const width = text.match(/\bwidth=["']([\d.]+)/i);
  const height = text.match(/\bheight=["']([\d.]+)/i);
  if (width && height) return positiveSize(Number(width[1]), Number(height[1]));
  return null;
}

export function contentTypeFor(filename: string) {
  const extension = path.extname(filename).toLowerCase();
  if (extension === ".png") return "image/png";
  if (extension === ".jpg" || extension === ".jpeg") return "image/jpeg";
  if (extension === ".webp") return "image/webp";
  if (extension === ".svg") return "image/svg+xml";
  return "application/octet-stream";
}
