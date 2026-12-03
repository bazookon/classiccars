"use client";

import { useActionState } from "react";
import { castVote, unlockEvent } from "@/server/actions";

export function VoteButton({ vehicleId, selected }: { vehicleId: string; selected: boolean }) {
  const [state, action, pending] = useActionState(castVote, null);
  return (
    <form action={action}>
      <input type="hidden" name="vehicleId" value={vehicleId} />
      <button className={selected ? "vote-button is-selected" : "vote-button"} disabled={pending || selected}>
        {pending ? "Guardando…" : selected ? "Tu voto" : "Votar"}
      </button>
      {state?.error && <p className="form-error">{state.error}</p>}
    </form>
  );
}

export function VoteDock({
  vehicleId,
  brand,
  model,
  year,
  owner,
  open,
  unlocked,
  selected,
  hasVote,
}: {
  vehicleId: string;
  brand: string;
  model: string;
  year: number;
  owner: string;
  open: boolean;
  unlocked: boolean;
  selected: boolean;
  hasVote: boolean;
}) {
  const note = !open
    ? "La votación está cerrada"
    : !unlocked
      ? "Ingresa el código para votar"
      : selected
        ? "Este es tu voto"
        : hasVote
          ? "Esto cambia tu voto"
          : "Un voto por persona. Puedes cambiarlo.";
  const canVote = open && unlocked;

  return (
    <aside className="vote-dock" aria-label="Votación">
      <div className="vote-dock-copy">
        <strong>
          {brand} {model}
        </strong>
        <span className="vote-dock-meta">
          <b>{year}</b>
          {owner.trim() ? <em>{owner}</em> : null}
        </span>
      </div>
      <p className="vote-dock-note" id="vote-note">
        {note}
      </p>
      <div className="vote-dock-action">
        {canVote ? (
          <VoteButton vehicleId={vehicleId} selected={selected} />
        ) : (
          <button type="button" className="button primary" disabled aria-describedby="vote-note">
            Votar
          </button>
        )}
      </div>
    </aside>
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
