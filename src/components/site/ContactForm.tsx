"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sendContact, type ContactState } from "@/app/(site)/contact/actions";
import { CONTACT_SERVICES } from "@/lib/taxonomy";
import { ArrowRight } from "./Icons";
import { keepValues } from "@/lib/client/keep-form";

const initial: ContactState = { ok: false, message: "" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const [startedAt, setStartedAt] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => setStartedAt(Date.now()), []);
  useEffect(() => {
    if (state.message) statusRef.current?.focus();
    if (state.ok) formRef.current?.reset();
  }, [state]);

  const err = (k: string) => state.errors?.[k];
  const v = (k: string) => (state.ok ? "" : state.values?.[k] ?? "");
  const field = (k: string) => `field${err(k) ? " field--error" : ""}`;
  const describedBy = (k: string) => (err(k) ? `${k}-error` : undefined);

  return (
    <form ref={formRef} action={action} onSubmit={keepValues(action)} noValidate className="form-grid" aria-describedby="form-status">
      <AnimatePresence>
        {state.message && (
          <motion.div
            key={state.message}
            id="form-status"
            ref={statusRef}
            tabIndex={-1}
            role={state.ok ? "status" : "alert"}
            className={`alert span-2 ${state.ok ? "alert--success" : "alert--error"}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {state.message}
          </motion.div>
        )}
      </AnimatePresence>

      <input type="hidden" name="started_at" value={startedAt} />
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="website">Ne pas remplir ce champ</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={field("name")}>
        <label htmlFor="name">Nom et prénom *</label>
        <input id="name" name="name" className="input" required maxLength={120} autoComplete="name" defaultValue={v("name")} aria-invalid={!!err("name")} aria-describedby={describedBy("name")} />
        {err("name") && <span id="name-error" className="field__error">{err("name")}</span>}
      </div>
      <div className={field("email")}>
        <label htmlFor="email">Adresse électronique *</label>
        <input id="email" name="email" type="email" className="input" required maxLength={160} autoComplete="email" defaultValue={v("email")} aria-invalid={!!err("email")} aria-describedby={describedBy("email")} />
        {err("email") && <span id="email-error" className="field__error">{err("email")}</span>}
      </div>
      <div className={field("phone")}>
        <label htmlFor="phone">Téléphone</label>
        <input id="phone" name="phone" type="tel" className="input" maxLength={30} autoComplete="tel" defaultValue={v("phone")} aria-invalid={!!err("phone")} aria-describedby={describedBy("phone")} />
        {err("phone") && <span id="phone-error" className="field__error">{err("phone")}</span>}
      </div>
      <div className={field("service")}>
        <label htmlFor="service">Objet de la demande *</label>
        <select id="service" name="service" className="select" required defaultValue={v("service")} aria-invalid={!!err("service")} aria-describedby={describedBy("service")}>
          <option value="">Sélectionnez…</option>
          {Object.entries(CONTACT_SERVICES).map(([k, l]) => (
            <option key={k} value={k}>{l}</option>
          ))}
        </select>
        {err("service") && <span id="service-error" className="field__error">{err("service")}</span>}
      </div>
      <div className={`${field("subject")} span-2`}>
        <label htmlFor="subject">Sujet *</label>
        <input id="subject" name="subject" className="input" required maxLength={160} defaultValue={v("subject")} aria-invalid={!!err("subject")} aria-describedby={describedBy("subject")} />
        {err("subject") && <span id="subject-error" className="field__error">{err("subject")}</span>}
      </div>
      <div className={`${field("body")} span-2`}>
        <label htmlFor="body">Message *</label>
        <textarea id="body" name="body" className="textarea" required minLength={20} maxLength={5000} defaultValue={v("body")} aria-invalid={!!err("body")} aria-describedby={describedBy("body") ?? "body-hint"} />
        <span id="body-hint" className="hint">20 caractères minimum, 5 000 au maximum.</span>
        {err("body") && <span id="body-error" className="field__error">{err("body")}</span>}
      </div>
      <div className={`${field("consent")} span-2`}>
        <label className="checkbox">
          <input type="checkbox" name="consent" required aria-invalid={!!err("consent")} />
          <span>
            J&apos;accepte que les informations saisies soient utilisées par le ministère pour traiter ma demande, conformément à la <a href="/confidentialite">politique de confidentialité</a>. *
          </span>
        </label>
        {err("consent") && <span className="field__error">{err("consent")}</span>}
      </div>
      <div className="span-2" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
        <span className="hint muted" style={{ fontSize: "0.85rem" }}>* Champs obligatoires</span>
        <button className="btn" type="submit" disabled={pending}>
          {pending ? "Envoi en cours…" : "Envoyer le message"} <ArrowRight className="btn__arrow" />
        </button>
      </div>
    </form>
  );
}
