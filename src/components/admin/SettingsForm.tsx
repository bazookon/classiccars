"use client";

import { useActionState } from "react";
import type { Settings } from "@/lib/types";
import { updateSettings } from "@/server/actions";

export function SettingsForm({ settings }: { settings: Settings }) {
  const [state, action, pending] = useActionState(updateSettings, null);
  return (
    <form action={action} className="form-grid panel">
      <label className="field">
        Nombre del evento
        <input name="eventTitle" defaultValue={settings.eventTitle} required />
      </label>
      <label className="field">
        Bajada
        <input name="eventSubtitle" defaultValue={settings.eventSubtitle} />
      </label>
      <div className="two">
        <label className="field">
          Lugar
          <input name="eventPlace" defaultValue={settings.eventPlace} />
        </label>
        <label className="field">
          Fecha
          <input name="eventDate" defaultValue={settings.eventDate} placeholder="12 de diciembre de 2026" />
        </label>
      </div>
      <label className="field">
        Código para votar
        <input name="eventCode" defaultValue={settings.eventCode} autoComplete="off" />
        <span className="hint">Si lo dejas vacío, cualquiera que abra el sitio puede votar mientras la votación esté abierta.</span>
      </label>
      <label className="check">
        <input name="votingOpen" type="checkbox" value="1" defaultChecked={settings.votingOpen} />
        Votación abierta
      </label>
      <label className="check">
        <input name="showResults" type="checkbox" value="1" defaultChecked={settings.showResults} />
        Mostrar resultados al público
      </label>
      <button className="button primary" disabled={pending}>
        {pending ? "Guardando…" : "Guardar ajustes"}
      </button>
      {state?.error && <p className="form-error">{state.error}</p>}
      {state?.ok && <p className="form-ok">{state.ok}</p>}
    </form>
  );
}
