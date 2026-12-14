"use client";

import { useState } from "react";
import { Print } from "./Icons";

/** Partage d'un contenu : réseaux, copie du lien, impression. */
export function Share({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
  const enc = encodeURIComponent;
  return (
    <div className="share" aria-label="Partager">
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
      <a href={`https://x.com/intent/post?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener noreferrer">X</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* presse-papiers indisponible */
          }
        }}
      >
        {copied ? "Lien copié" : "Copier le lien"}
      </button>
      <button type="button" onClick={() => window.print()} aria-label="Imprimer la page">
        <Print size={16} />
      </button>
    </div>
  );
}
