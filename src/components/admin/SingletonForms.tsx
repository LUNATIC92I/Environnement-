"use client";

import { useActionState } from "react";
import type { Field } from "@/lib/admin/entities";
import { SETTING_GROUPS } from "@/lib/admin/settings";
import { changePassword, saveMinister, saveSettings, type FormState } from "@/app/admin/actions";
import { FieldInput } from "./Fields";
import { keepValues } from "@/lib/client/keep-form";

const initial: FormState = { ok: false, message: "" };

function Status({ state }: { state: FormState }) {
  if (!state.message) return null;
  return (
    <div className={`alert ${state.ok ? "alert--success" : "alert--error"}`} role={state.ok ? "status" : "alert"} style={{ marginBottom: "1.25rem" }}>
      {state.message}
    </div>
  );
}

function Submit({ pending }: { pending: boolean }) {
  return (
    <div className="adm-form-actions">
      <span className="muted" style={{ fontSize: "0.85rem" }}>Les modifications sont publiées immédiatement.</span>
      <button className="btn btn--small" type="submit" disabled={pending}>{pending ? "Enregistrement…" : "Enregistrer"}</button>
    </div>
  );
}

export function MinisterForm({ fields, values }: { fields: Field[]; values: Record<string, unknown> }) {
  const [state, action, pending] = useActionState(saveMinister, initial);
  return (
    <form action={action} onSubmit={keepValues(action)} noValidate>
      <Status state={state} />
      <div className="adm-card">
        <div className="adm-form">
          {fields.map((f) => (
            <FieldInput key={f.name} field={f} value={values[f.name]} error={state.errors?.[f.name]} />
          ))}
        </div>
      </div>
      <Submit pending={pending} />
    </form>
  );
}

export function SettingsForm({ values }: { values: Record<string, string> }) {
  const [state, action, pending] = useActionState(saveSettings, initial);
  return (
    <form action={action} onSubmit={keepValues(action)} noValidate>
      <Status state={state} />
      {SETTING_GROUPS.map((g) => (
        <section key={g.title} className="adm-card">
          <h2>{g.title}</h2>
          <div className="adm-form">
            {g.fields.map((f) => (
              <FieldInput
                key={f.key}
                field={{ name: f.key, label: f.label, type: f.type ?? "text", help: f.help, full: f.type === "textarea", max: 1000 }}
                value={values[f.key]}
                error={state.errors?.[f.key]}
              />
            ))}
            {g.title === "Coordonnées officielles" && (
              <FieldInput field={{ name: "contact_placeholder", label: "Coordonnées provisoires", type: "boolean", help: "Affiche une mention « à confirmer » sur la page Contact." }} value={values.contact_placeholder === "1"} />
            )}
          </div>
        </section>
      ))}
      <Submit pending={pending} />
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  const fields: Field[] = [
    { name: "current", label: "Mot de passe actuel", type: "password", required: true },
    { name: "next", label: "Nouveau mot de passe", type: "password", required: true, help: "10 caractères minimum, avec majuscule, minuscule et chiffre." },
    { name: "confirm", label: "Confirmation", type: "password", required: true },
  ];
  return (
    <form action={action} onSubmit={keepValues(action)} noValidate style={{ maxWidth: 560 }}>
      <Status state={state} />
      <div className="adm-card">
        <h2>Changer de mot de passe</h2>
        <div className="adm-form" style={{ gridTemplateColumns: "1fr" }}>
          {fields.map((f) => (
            <FieldInput key={f.name} field={f} value="" error={state.errors?.[f.name]} />
          ))}
        </div>
      </div>
      <Submit pending={pending} />
    </form>
  );
}
