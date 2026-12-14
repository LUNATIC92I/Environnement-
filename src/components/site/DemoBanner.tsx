import { Info } from "./Icons";

/** Signale clairement un contenu de démonstration destiné à être remplacé. */
export function DemoBanner({ children }: { children?: React.ReactNode }) {
  return (
    <div className="demo-banner" role="note">
      <Info size={20} />
      <div>
        {children ?? (
          <>
            <strong>Contenu de démonstration.</strong> Ce contenu illustre la mise en page du portail. Il doit être remplacé par les informations officielles validées par le ministère.
          </>
        )}
      </div>
    </div>
  );
}

export function DemoTag({ label = "Démonstration" }: { label?: string }) {
  return <span className="tag-demo">{label}</span>;
}
