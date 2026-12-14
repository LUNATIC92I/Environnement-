"use client";

import Image from "next/image";
import { useState } from "react";
import type { Field } from "@/lib/admin/entities";
import { renderMarkdown } from "@/lib/markdown";

type Props = { field: Field; value: unknown; error?: string; parents?: { id: number; label: string }[] };

/** Rendu d'un champ de formulaire d'administration selon son type. */
export function FieldInput({ field: f, value, error, parents }: Props) {
  const id = `f-${f.name}`;
  const describedBy = [f.help ? `${id}-help` : null, error ? `${id}-err` : null].filter(Boolean).join(" ") || undefined;
  const common = { id, name: f.name, "aria-invalid": !!error, "aria-describedby": describedBy };
  const str = value === null || value === undefined ? "" : String(value);

  let control: React.ReactNode;
  switch (f.type) {
    case "textarea":
      control = <textarea {...common} className="textarea" defaultValue={str} maxLength={f.max} rows={4} style={{ minHeight: 110 }} />;
      break;
    case "markdown":
      control = <MarkdownInput common={common} initial={str} />;
      break;
    case "select":
      control = (
        <select {...common} className="select" defaultValue={str || String(f.default ?? "")}>
          {!f.required && <option value="">Aucun</option>}
          {f.required && !str && !f.default && <option value="">Sélectionnez…</option>}
          {Object.entries(f.options ?? {}).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      );
      break;
    case "parent":
      control = (
        <select {...common} className="select" defaultValue={str}>
          <option value="">Aucune (premier niveau)</option>
          {parents?.map((p) => (
            <option key={p.id} value={p.id}>{p.label}</option>
          ))}
        </select>
      );
      break;
    case "boolean":
      return (
        <div className={`field${f.full ? " full" : ""}`}>
          <label className="checkbox" htmlFor={id}>
            <input type="checkbox" id={id} name={f.name} defaultChecked={value === undefined ? Boolean(f.default) : Boolean(value)} aria-describedby={describedBy} />
            <span>
              <strong style={{ color: "var(--ink)" }}>{f.label}</strong>
              {f.help && <span id={`${id}-help`} className="hint" style={{ display: "block" }}>{f.help}</span>}
            </span>
          </label>
        </div>
      );
    case "number":
      control = <input {...common} type="text" inputMode="decimal" className="input" defaultValue={value === undefined ? String(f.default ?? "") : str} />;
      break;
    case "date":
      control = <input {...common} type="date" className="input" defaultValue={str} />;
      break;
    case "datetime":
      control = <input {...common} type="datetime-local" className="input" defaultValue={str} />;
      break;
    case "image":
      control = <ImageInput name={f.name} id={id} initial={str} describedBy={describedBy} />;
      break;
    case "document":
      control = (
        <div>
          {str && (
            <p style={{ margin: "0 0 0.5rem", fontSize: "0.85rem" }}>
              Fichier actuel :{" "}
              <a href={str} target="_blank" rel="noopener">
                {str.split("/").pop()}
              </a>
            </p>
          )}
          <input id={id} name={`${f.name}__file`} type="file" accept=".pdf,.docx,.xlsx,application/pdf" className="input" aria-describedby={describedBy} />
        </div>
      );
      break;
    case "password":
      control = <input {...common} type="password" className="input" autoComplete="new-password" />;
      break;
    case "email":
      control = <input {...common} type="email" className="input" defaultValue={str} maxLength={f.max} />;
      break;
    default:
      control = <input {...common} type="text" className="input" defaultValue={str} maxLength={f.max} />;
  }

  return (
    <div className={`field${error ? " field--error" : ""}${f.full || f.type === "markdown" ? " full" : ""}`}>
      <label htmlFor={id}>
        {f.label}
        {f.required && " *"}
      </label>
      {control}
      {f.help && <span id={`${id}-help`} className="hint">{f.help}</span>}
      {error && <span id={`${id}-err`} className="field__error">{error}</span>}
    </div>
  );
}

function MarkdownInput({ common, initial }: { common: Record<string, unknown>; initial: string }) {
  const [text, setText] = useState(initial);
  const [preview, setPreview] = useState(false);
  return (
    <div>
      <div className="md-tabs" role="group" aria-label="Mode d'édition">
        <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)}>Rédaction</button>
        <button type="button" aria-pressed={preview} onClick={() => setPreview(true)}>Aperçu</button>
        <span className="hint" style={{ marginLeft: "auto", alignSelf: "center" }}>
          ## Titre · **gras** · *italique* · - liste · [lien](/adresse) · !!! encadré
        </span>
      </div>
      <textarea {...common} className="textarea textarea--md" value={text} onChange={(e) => setText(e.target.value)} hidden={preview} />
      {preview && <div className="md-preview prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(text) || "<p><em>Aucun contenu.</em></p>" }} />}
    </div>
  );
}

function ImageInput({ name, id, initial, describedBy }: { name: string; id: string; initial: string; describedBy?: string }) {
  const [preview, setPreview] = useState<string | null>(initial || null);
  const [removed, setRemoved] = useState(false);
  return (
    <div className="img-field">
      <div className="img-field__preview">
        {preview && !removed ? (
          preview.startsWith("blob:") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Aperçu" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <Image src={preview} alt="Aperçu" fill sizes="140px" />
          )
        ) : (
          "Aucune image"
        )}
      </div>
      <div style={{ display: "grid", gap: "0.5rem", flex: 1 }}>
        <input type="hidden" name={name} value={initial} />
        <input
          id={id}
          type="file"
          name={`${name}__file`}
          accept="image/jpeg,image/png,image/webp"
          className="input"
          aria-describedby={describedBy}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setPreview(URL.createObjectURL(file));
              setRemoved(false);
            }
          }}
        />
        {initial && (
          <label className="checkbox">
            <input type="checkbox" name={`${name}__remove`} onChange={(e) => setRemoved(e.target.checked)} />
            <span>Retirer l&apos;image</span>
          </label>
        )}
      </div>
    </div>
  );
}
