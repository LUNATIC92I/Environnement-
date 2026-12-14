/**
 * Motif de courbes de niveau, inspiré de la bathymétrie du lac Tchad.
 * Généré de façon déterministe (aucune ressource externe).
 */
function ring(cx: number, cy: number, r: number, seed: number) {
  const pts: string[] = [];
  const steps = 72;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const wobble = 1 + 0.08 * Math.sin(a * 3 + seed) + 0.05 * Math.sin(a * 5 + seed * 1.7) + 0.03 * Math.cos(a * 7 + seed * 0.6);
    const x = cx + Math.cos(a) * r * 1.35 * wobble;
    const y = cy + Math.sin(a) * r * wobble;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `${pts.join(" ")}Z`;
}

export function Contours({ cx = 900, cy = 260, count = 16 }: { cx?: number; cy?: number; count?: number }) {
  const paths = Array.from({ length: count }, (_, i) => ring(cx, cy, 40 + i * 38, i * 0.55));
  return (
    <svg className="contours" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={i % 4 === 0 ? 1.4 : 0.8} />
      ))}
    </svg>
  );
}
