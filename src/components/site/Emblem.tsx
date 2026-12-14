/**
 * Emblème provisoire du ministère : un cercle institutionnel réunissant
 * le soleil sahélien, la canopée et les eaux du lac Tchad.
 * À remplacer par le logotype officiel lorsqu'il sera fourni.
 */
export function Emblem({ className, title = "Emblème du ministère" }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" role="img" aria-label={title}>
      <circle cx="32" cy="32" r="30.5" fill="#174D32" />
      <circle cx="32" cy="32" r="26.5" fill="none" stroke="#D9C59A" strokeWidth="1" />
      <circle cx="32" cy="27" r="9" fill="#D9C59A" />
      <path d="M14 33c5.5-6.5 11.2-9.6 18-9.6s12.5 3.1 18 9.6c-5.6-3.1-11.6-4.4-18-4.4s-12.4 1.3-18 4.4Z" fill="#79A95B" />
      <path d="M31.2 23.6h1.6V36h-1.6z" fill="#174D32" />
      <path d="M12.5 39.5c3.2-2.2 6.4-2.2 9.6 0s6.4 2.2 9.6 0 6.4-2.2 9.6 0 6.4 2.2 9.6 0" fill="none" stroke="#1689A5" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 45.5c2.7-1.8 5.3-1.8 8 0s5.3 1.8 8 0 5.3-1.8 8 0 5.3 1.8 8 0" fill="none" stroke="#FFFFFF" strokeOpacity=".75" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 51c2-1.3 4-1.3 6 0s4 1.3 6 0 4-1.3 6 0" fill="none" stroke="#1689A5" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Flag() {
  return (
    <span className="flag" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}
