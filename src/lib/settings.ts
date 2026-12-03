import { db } from "./db";
import type { Settings } from "./types";

type SettingRow = { key: string; value: string };

export function getSettings(): Settings {
  const rows = db().prepare("SELECT key, value FROM settings").all() as SettingRow[];
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return {
    eventTitle: map.event_title || "Historias de Autos",
    eventSubtitle: map.event_subtitle || "",
    eventPlace: map.event_place || "",
    eventDate: map.event_date || "",
    votingOpen: map.voting_open === "1",
    showResults: map.show_results === "1",
    eventCode: map.event_code || "",
  };
}

export function saveSettings(settings: Settings) {
  const pairs: Record<string, string> = {
    event_title: settings.eventTitle.trim() || "Historias de Autos",
    event_subtitle: settings.eventSubtitle.trim(),
    event_place: settings.eventPlace.trim(),
    event_date: settings.eventDate.trim(),
    voting_open: settings.votingOpen ? "1" : "0",
    show_results: settings.showResults ? "1" : "0",
    event_code: settings.eventCode.trim(),
  };
  const statement = db().prepare(
    "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
  );
  db().exec("BEGIN");
  try {
    for (const [key, value] of Object.entries(pairs)) statement.run(key, value);
    db().exec("COMMIT");
  } catch (error) {
    db().exec("ROLLBACK");
    throw error;
  }
}
