"use client";

import { useActionState } from "react";
import { castVote, unlockEvent } from "@/server/actions";

export function VoteButton({ vehicleId, selected }: { vehicleId: string; selected: boolean }) {
  const [state, action, pending] = useActionState(castVote, null);
  return (
    <form action={action}>
      <input type="hidden" name="vehicleId" value={vehicleId} />
      <button className={selected ? "vote-button is-selected" : "vote-button"} disabled={pending || selected}>
        {pending ? "Guardando…" : selected ? "Tu voto" : "Votar este auto"}
      </button>
      {state?.error && <p className="form-error">{state.error}</p>}
    </form>
  );
}

export function EventCodeForm() {
  const [state, action, pending] = useActionState(unlockEvent, null);
  return (
    <form className="gate" action={action}>
      <p>La votación está abierta. Ingresa el código que te den en la exhibición.</p>
      <label className="field">
        Código del evento
        <input name="code" autoComplete="off" required />
      </label>
      <button className="button primary" disabled={pending}>
        {pending ? "Revisando…" : "Entrar a votar"}
      </button>
      {state?.error && <p className="form-error">{state.error}</p>}
      {state?.ok && <p className="form-ok">{state.ok}</p>}
    </form>
  );
}
