/**
 * Générateur minimal de PDF (une page, texte Helvetica) utilisé pour
 * produire les documents modèles de démonstration, sans dépendance.
 */
const MAP: Record<string, string> = { "’": "'", "œ": "oe", "Œ": "OE", "…": "...", "«": '"', "»": '"', " ": " " };

function latin(s: string) {
  return [...s].map((c) => MAP[c] ?? c).join("").replace(/[^\x20-\xFF]/g, "");
}
function esc(s: string) {
  return latin(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}
function wrap(text: string, max = 88) {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const w of para.split(" ")) {
      if ((line + " " + w).trim().length > max) {
        out.push(line.trim());
        line = w;
      } else line += " " + w;
    }
    out.push(line.trim());
  }
  return out;
}

export function makePdf(title: string, category: string, description: string, padKb = 0) {
  const lines: string[] = [];
  const push = (font: string, size: number, y: number, txt: string) => lines.push(`BT /${font} ${size} Tf 60 ${y} Td (${esc(txt)}) Tj ET`);
  push("F2", 10, 790, "REPUBLIQUE DU TCHAD");
  push("F1", 9, 776, "Unite  Travail  Progres");
  push("F2", 11, 750, "Ministere de l'Environnement, de la Peche et du Developpement Durable");
  let y = 690;
  for (const l of wrap(title, 60)) {
    push("F2", 17, y, l);
    y -= 24;
  }
  push("F1", 11, y - 6, `Categorie : ${category}`);
  y -= 50;
  const body = [
    "DOCUMENT DE DEMONSTRATION",
    "",
    description,
    "",
    "Ce fichier est un modele genere automatiquement pour illustrer le fonctionnement de l'espace documentaire du portail. Il n'a aucune valeur juridique ni officielle.",
    "",
    "Il doit etre remplace, depuis l'espace d'administration (rubrique Documents), par la version officielle du texte ou du rapport concerne, telle que publiee par les services competents ou au Journal officiel de la Republique du Tchad.",
  ].join("\n");
  for (const l of wrap(body)) {
    push(l === "DOCUMENT DE DEMONSTRATION" ? "F2" : "F1", 11, y, l);
    y -= 16;
  }
  // Commentaire de remplissage pour simuler un poids réaliste.
  const filler = padKb > 0 ? `\n% ${"x".repeat(padKb * 1024)}\n` : "";
  const stream = lines.join("\n") + filler;

  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>",
    `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objs.forEach((o, i) => {
    offsets.push(Buffer.byteLength(pdf, "latin1"));
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`;
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, "latin1");
}
