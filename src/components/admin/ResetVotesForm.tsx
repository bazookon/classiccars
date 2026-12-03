"use client";

import { useActionState } from "react";
import { resetVotes } from "@/server/actions";

export function ResetVotesForm() {
  const [state, action, pending] = useActionState(resetVotes, null);
  return (
    <form action={action} className="form-grid">
      <label className="check">
        <input type="checkbox" name="confirm" value="yes" />
        Borrar todos los votos
      </label>
      <button className="button secondary" disabled={pending}>
        {pending ? "Borrando…" : "Reiniciar votación"}
      </button>
      {state?.error && <p className="form-error">{state.error}</p>}
      {state?.ok && <p className="form-ok">{state.ok}</p>}
    </form>
  );
}
