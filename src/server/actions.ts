"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  GATE_COOKIE,
  passwordMatches,
  signGate,
  signSession,
  verifySessionToken,
  VOTER_COOKIE,
} from "@/lib/auth";
import { votingAccess } from "@/lib/access";
import { removeImage, storeImage } from "@/lib/media";
import { parseCsv, rowToInput, rowsFromJson } from "@/lib/parse-table";
import { getSettings, saveSettings } from "@/lib/settings";
import type { ActionState } from "@/lib/types";
import { createVehicle, deleteVehicle, getVehicle, updateVehicle, upsertImported } from "@/lib/vehicles";
import { clearVotes, saveVote } from "@/lib/votes";

async function cookieSecure() {
  const forced = process.env.COOKIE_SECURE?.trim().toLowerCase();
  if (forced === "1" || forced === "true") return true;
  if (forced === "0" || forced === "false") return false;
  const proto = (await headers()).get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  return proto === "https";
}

async function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: await cookieSecure(),
    path: "/",
    maxAge,
  };
}

async function requireAdmin() {
  const jar = await cookies();
  if (!(await verifySessionToken(jar.get(ADMIN_COOKIE)?.value))) redirect("/admin/login");
}

function refresh(slug?: string) {
  revalidatePath("/");
  revalidatePath("/results");
  revalidatePath("/admin");
  revalidatePath("/admin/vehicles");
  revalidatePath("/admin/voting");
  if (slug) revalidatePath(`/vehicles/${slug}`);
}

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (process.env.NODE_ENV === "production" && !process.env.ADMIN_PASSWORD) {
    return { error: "Falta ADMIN_PASSWORD en el servidor." };
  }
  const password = String(formData.get("password") || "");
  if (!(await passwordMatches(password))) return { error: "Contraseña incorrecta." };
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, await signSession(), await cookieOptions(60 * 60 * 24 * 14));
  const next = String(formData.get("next") || "/admin");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, "", await cookieOptions(0));
  redirect("/admin/login");
}

export async function castVote(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const access = await votingAccess();
  if (!access.open) return { error: "La votación está cerrada." };
  if (!access.unlocked) return { error: "Ingresa el código del evento para votar." };
  const vehicle = getVehicle(String(formData.get("vehicleId") || ""));
  if (!vehicle?.published) return { error: "Ese auto no está en la votación." };
  const jar = await cookies();
  let voterId = jar.get(VOTER_COOKIE)?.value;
  if (!voterId || !/^[0-9a-f-]{36}$/i.test(voterId)) {
    voterId = crypto.randomUUID();
    jar.set(VOTER_COOKIE, voterId, await cookieOptions(60 * 60 * 24 * 60));
  }
  saveVote(voterId, vehicle.id);
  refresh(vehicle.slug);
  return { ok: "Voto guardado." };
}

export async function unlockEvent(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const settings = getSettings();
  if (!settings.eventCode) return { ok: "Este evento no pide código." };
  const code = String(formData.get("code") || "").trim();
  if (code !== settings.eventCode) return { error: "El código no coincide." };
  const jar = await cookies();
  jar.set(GATE_COOKIE, await signGate(settings.eventCode), await cookieOptions(60 * 60 * 24 * 2));
  revalidatePath("/", "layout");
  return { ok: "Código aceptado. Ya puedes votar." };
}

export async function saveVehicle(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = rowToInput(Object.fromEntries([...formData.entries()].filter((entry): entry is [string, string] => typeof entry[1] === "string")), {
    defaultPublished: false,
    sortOrder: 0,
  });
  if ("error" in parsed) return { error: parsed.error };

  const id = String(formData.get("id") || "");
  const current = id ? getVehicle(id) : null;
  if (id && !current) return { error: "Ese auto ya no existe." };

  let photoPath: string | null | undefined;
  let brandLogoPath: string | null | undefined;
  try {
    const photo = formData.get("photo");
    const logo = formData.get("brandLogo");
    if (photo instanceof File && photo.size > 0) photoPath = await storeImage(photo);
    else if (formData.get("clearPhoto") === "1") photoPath = null;
    if (logo instanceof File && logo.size > 0) brandLogoPath = await storeImage(logo);
    else if (formData.get("clearLogo") === "1") brandLogoPath = null;
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo guardar la imagen." };
  }

  const vehicle = current
    ? updateVehicle(current.id, parsed.input, { photoPath, brandLogoPath })
    : createVehicle(parsed.input, { photoPath: photoPath ?? null, brandLogoPath: brandLogoPath ?? null });
  if (!vehicle) return { error: "No se pudo guardar." };

  if (current) {
    if (photoPath !== undefined && current.photoPath && current.photoPath !== vehicle.photoPath) {
      await removeImage(current.photoPath);
    }
    if (brandLogoPath !== undefined && current.brandLogoPath && current.brandLogoPath !== vehicle.brandLogoPath) {
      await removeImage(current.brandLogoPath);
    }
  }
  refresh(vehicle.slug);
  if (current && current.slug !== vehicle.slug) refresh(current.slug);
  redirect(`/admin/vehicles/${vehicle.id}?saved=1`);
}

export async function removeVehicle(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  if (formData.get("confirm") !== "yes") return { error: "Marca la casilla para eliminar el auto." };
  const vehicle = deleteVehicle(String(formData.get("id") || ""));
  if (!vehicle) return { error: "Ese auto ya no existe." };
  await removeImage(vehicle.photoPath);
  await removeImage(vehicle.brandLogoPath);
  refresh(vehicle.slug);
  redirect("/admin/vehicles");
}

export async function importVehicles(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Elige un archivo JSON, CSV o Excel." };
  if (file.size > 5 * 1024 * 1024) return { error: "El archivo supera 5 MB." };
  const publish = formData.get("publish") === "1";
  let rows: Record<string, unknown>[];
  try {
    rows = await readTableFile(file);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo leer el archivo." };
  }
  if (!rows.length) return { error: "El archivo no trae autos." };
  if (rows.length > 80) return { error: "El límite es 80 autos por archivo." };

  const details: string[] = [];
  let saved = 0;
  rows.forEach((row, index) => {
    const parsed = rowToInput(row, { defaultPublished: publish, sortOrder: index + 1 });
    if ("error" in parsed) {
      details.push(`Registro ${index + 1}: ${parsed.error}`);
      return;
    }
    upsertImported(parsed.input);
    saved += 1;
  });
  if (!saved) return { error: "No se importó ningún auto.", details };
  refresh();
  return {
    ok: `Se importaron ${saved} autos. Las fotos que ya estaban cargadas se mantienen.`,
    details,
  };
}

async function readTableFile(file: File) {
  const name = file.name.toLowerCase();
  const buffer = Buffer.from(await file.arrayBuffer());
  if (name.endsWith(".json") || file.type.includes("json")) return rowsFromJson(buffer.toString("utf8"));
  if (name.endsWith(".csv") || file.type.includes("csv") || file.type.startsWith("text/")) {
    return parseCsv(buffer.toString("utf8"));
  }
  if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
    const XLSX = await import("xlsx");
    const book = XLSX.read(buffer, { type: "buffer" });
    const sheet = book.Sheets[book.SheetNames[0]];
    if (!sheet) return [];
    return XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "", raw: false });
  }
  throw new Error("Usa un archivo .json, .csv o .xlsx.");
}

export async function updateSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const title = String(formData.get("eventTitle") || "").trim();
  if (!title) return { error: "El evento necesita un nombre." };
  if (title.length > 80) return { error: "El nombre del evento es demasiado largo." };
  saveSettings({
    eventTitle: title,
    eventSubtitle: String(formData.get("eventSubtitle") || "").slice(0, 180),
    eventPlace: String(formData.get("eventPlace") || "").slice(0, 80),
    eventDate: String(formData.get("eventDate") || "").slice(0, 80),
    votingOpen: formData.get("votingOpen") === "1",
    showResults: formData.get("showResults") === "1",
    eventCode: String(formData.get("eventCode") || "").trim().slice(0, 40),
  });
  refresh();
  return { ok: "Ajustes guardados." };
}

export async function resetVotes(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  if (formData.get("confirm") !== "yes") return { error: "Marca la casilla para borrar los votos." };
  clearVotes();
  refresh();
  return { ok: "Votos borrados." };
}
