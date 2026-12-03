import { expect, test } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("a fresh database seeds two unpublished examples and stores a vote", async () => {
  process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "classiccars-"));
  process.env.SESSION_SECRET = "test-secret-test-secret";
  const { listVehicles, getVehicleBySlug } = await import("./vehicles");
  const { saveVote, voteTotals, clearVotes } = await import("./votes");
  const vehicles = listVehicles();
  expect(vehicles.map((vehicle) => vehicle.slug).sort()).toEqual(["chevrolet-blazer-k5-1991", "ford-mustang-1966"]);
  expect(vehicles.every((vehicle) => vehicle.published === false)).toBe(true);
  const mustang = getVehicleBySlug("ford-mustang-1966");
  expect(mustang).not.toBeNull();
  saveVote("voter-1", mustang!.id);
  saveVote("voter-1", mustang!.id);
  expect(voteTotals()[mustang!.id]).toBe(1);
  clearVotes();
  expect(voteTotals()[mustang!.id]).toBeUndefined();
});
