import path from "node:path";

export function dataDir() {
  return process.env.DATA_DIR || path.join(process.cwd(), "data");
}

export function uploadsDir() {
  return path.join(dataDir(), "uploads");
}

export function databaseFile() {
  return path.join(dataDir(), "classiccars.sqlite");
}
