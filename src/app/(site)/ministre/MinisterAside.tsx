import Image from "next/image";
import type { Minister } from "@/lib/content";

/** Portrait et identité du ministre (colonne latérale des pages dédiées). */
export function MinisterAside({ minister }: { minister: Minister }) {
  return (
    <div className="side-box" style={{ background: "var(--sand-soft)" }}>
      <div className="minister__frame" style={{ marginBottom: "1rem" }}>
        {minister.photo ? (
          <Image src={minister.photo} alt={`Portrait officiel : ${minister.full_name}`} fill sizes="280px" />
        ) : (
          <div className="minister__placeholder">
            <svg viewBox="0 0 200 220" aria-hidden="true">
              <circle cx="100" cy="70" r="42" fill="currentColor" />
              <path d="M20 220c4-62 38-96 80-96s76 34 80 96Z" fill="currentColor" />
            </svg>
          </div>
        )}
      </div>
      <h2 style={{ marginBottom: "0.2rem" }}>{minister.full_name}</h2>
      <p style={{ margin: 0 }}>{minister.title}</p>
    </div>
  );
}
