"use client";

import { useActionState, useEffect, useRef } from "react";
import { trackEvent } from "@/lib/umami";
import { castVote, unlockEvent } from "@/server/actions";

export function VoteButton({
  vehicleId,
  slug,
  source,
  selected,
}: {
  vehicleId: string;
  slug: string;
  source: "inicio" | "ficha";
  selected: boolean;
}) {
  const [state, action, pending] = useActionState(castVote, null);
  const sent = useRef<typeof state>(null);
  useEffect(() => {
    if (!state?.ok || sent.current === state) return;
    sent.current = state;
    trackEvent("voto", { vehiculo: slug, lugar: source });
  }, [state, slug, source]);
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
  slug,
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
  slug: string;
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
    <aside className="vote-card" aria-label="Votación">
      <div>
        <strong>
          {brand} {model}
        </strong>
        <p className="vote-card-meta">
          <b>{year}</b>
          {owner.trim() ? <span>{owner}</span> : null}
        </p>
      </div>
      {canVote ? (
        <VoteButton vehicleId={vehicleId} slug={slug} source="ficha" selected={selected} />
      ) : (
        <button type="button" className="button primary" disabled aria-describedby="vote-note">
          Votar
        </button>
      )}
      <p className="vote-card-note" id="vote-note">
        {note}
      </p>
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
