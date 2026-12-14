"use client";

import { useActionState } from "react";
import { login, type FormState } from "@/app/admin/actions";
import { keepValues } from "@/lib/client/keep-form";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(login, { ok: false, message: "" });
  return (
    <form action={action} onSubmit={keepValues(action)} noValidate>
      {state.message && (
        <div className="alert alert--error" role="alert">
          {state.message}
        </div>
      )}
      <input type="hidden" name="next" value={next} />
      <div className="field">
        <label htmlFor="email">Adresse électronique</label>
        <input id="email" name="email" type="email" className="input" autoComplete="username" required />
      </div>
      <div className="field">
        <label htmlFor="password">Mot de passe</label>
        <input id="password" name="password" type="password" className="input" autoComplete="current-password" required />
      </div>
      <button className="btn" type="submit" disabled={pending} style={{ justifyContent: "center" }}>
        {pending ? "Vérification…" : "Se connecter"}
      </button>
      <p className="muted" style={{ fontSize: "0.82rem", margin: 0 }}>
        Après cinq tentatives infructueuses, l&apos;accès est suspendu pendant quinze minutes.
      </p>
    </form>
  );
}
