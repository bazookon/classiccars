import { db } from "./db";

export function voteTotals() {
  const rows = db().prepare("SELECT vehicle_id, COUNT(*) AS total FROM votes GROUP BY vehicle_id").all() as {
    vehicle_id: string;
    total: number;
  }[];
  const totals: Record<string, number> = {};
  for (const row of rows) totals[row.vehicle_id] = Number(row.total);
  return totals;
}

export function voteCount() {
  const row = db().prepare("SELECT COUNT(*) AS total FROM votes").get() as { total: number };
  return Number(row.total);
}

export function getVote(voterId: string) {
  const row = db().prepare("SELECT vehicle_id FROM votes WHERE voter_id = ?").get(voterId) as
    | { vehicle_id: string }
    | undefined;
  return row?.vehicle_id ?? null;
}

export function saveVote(voterId: string, vehicleId: string) {
  const now = new Date().toISOString();
  db()
    .prepare(
      `INSERT INTO votes (voter_id, vehicle_id, created_at, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(voter_id) DO UPDATE SET vehicle_id = excluded.vehicle_id, updated_at = excluded.updated_at`,
    )
    .run(voterId, vehicleId, now, now);
}

export function clearVotes() {
  db().prepare("DELETE FROM votes").run();
}
