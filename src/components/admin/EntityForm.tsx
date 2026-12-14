"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { Field } from "@/lib/admin/entities";
import type { FormState } from "@/app/admin/actions";
import { FieldInput } from "./Fields";
import { keepValues } from "@/lib/client/keep-form";

type Props = {
  fields: Field[];
  values: Record<string, unknown>;
  action: (prev: FormState, form: FormData) => Promise<FormState>;
  backHref: string;
  publicUrl?: string | null;
  parents?: { id: number; label: string }[];
  created?: boolean;
};

/** Formulaire générique de création / modification d'un contenu. */
export function EntityForm({ fields, values, action, backHref, publicUrl, parents, created }: Props) {
  const [state, formAction, pending] = useActionState(action, { ok: false, message: created ? "Élément créé avec succès." : "" });
  const ok = state.ok || (Boolean(created) && state.message === "Élément créé avec succès.");
  return (
    <form action={formAction} onSubmit={keepValues(formAction)} noValidate>
      {state.message && (
        <div className={`alert ${ok ? "alert--success" : "alert--error"}`} role={ok ? "status" : "alert"} style={{ marginBottom: "1.25rem" }}>
          {state.message}
        </div>
      )}
      <div className="adm-card">
        <div className="adm-form">
          {fields.map((f) => (
            <FieldInput key={f.name} field={f} value={values[f.name]} error={state.errors?.[f.name]} parents={parents} />
          ))}
        </div>
      </div>
      <div className="adm-form-actions">
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <Link href={backHref} className="adm-btn">Retour à la liste</Link>
          {publicUrl && (
            <a href={publicUrl} className="adm-btn" target="_blank" rel="noopener">
              Voir sur le site
            </a>
          )}
        </div>
        <button className="btn btn--small" type="submit" disabled={pending}>
          {pending ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
