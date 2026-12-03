"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { login } from "@/server/actions";

function LoginForm() {
  const params = useSearchParams();
  const next = params.get("next") || "/admin";
  const [state, action, pending] = useActionState(login, null);
  return (
    <form className="login-card" action={action}>
      <img className="login-mark" src="/brand/historias.png" alt="Historias de Autos" />
      <h1>Administración</h1>
      <input type="hidden" name="next" value={next} />
      <label className="field">
        Contraseña
        <input name="password" type="password" autoFocus required />
      </label>
      {state?.error && <p className="form-error">{state.error}</p>}
      <button className="button primary" disabled={pending}>
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="login-screen">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
