"use client";

import { useActionState } from "react";
import { importVehicles } from "@/server/actions";

export function ImportForm() {
  const [state, action, pending] = useActionState(importVehicles, null);
  return (
    <form action={action} className="form-grid panel">
      <label className="field">
        Archivo
        <input name="file" type="file" accept=".json,.csv,.xlsx,.xls,application/json,text/csv" required />
      </label>
      <label className="check">
        <input name="publish" type="checkbox" value="1" defaultChecked />
        Publicar los autos importados
      </label>
      <p className="hint">
        Si ya existe la misma marca, modelo, año y unidad, se actualizan los textos y se conservan la foto y el logo.
      </p>
      <button className="button primary" disabled={pending}>
        {pending ? "Importando…" : "Importar"}
      </button>
      {state?.error && <p className="form-error">{state.error}</p>}
      {state?.ok && <p className="form-ok">{state.ok}</p>}
      {state?.details?.map((detail) => (
        <p key={detail} className="form-error">
          {detail}
        </p>
      ))}
    </form>
  );
}
