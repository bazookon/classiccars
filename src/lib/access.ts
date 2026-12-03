import { cookies } from "next/headers";
import { GATE_COOKIE, verifyGate, VOTER_COOKIE } from "./auth";
import { getSettings } from "./settings";
import { getVote } from "./votes";

export async function votingAccess() {
  const settings = getSettings();
  if (!settings.votingOpen) return { settings, open: false, unlocked: false };
  if (!settings.eventCode) return { settings, open: true, unlocked: true };
  const jar = await cookies();
  const unlocked = await verifyGate(jar.get(GATE_COOKIE)?.value, settings.eventCode);
  return { settings, open: true, unlocked };
}

export async function currentChoice() {
  const jar = await cookies();
  const voterId = jar.get(VOTER_COOKIE)?.value;
  if (!voterId) return null;
  return getVote(voterId);
}
