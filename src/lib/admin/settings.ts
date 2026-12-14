/** Paramètres institutionnels modifiables, regroupés pour le formulaire. */
export const SETTING_GROUPS: { title: string; fields: { key: string; label: string; type?: "textarea"; help?: string }[] }[] = [
  {
    title: "Identité du portail",
    fields: [
      { key: "site_name", label: "Nom complet du ministère" },
      { key: "short_name", label: "Sigle" },
      { key: "footer_about", label: "Présentation courte (pied de page)", type: "textarea" },
    ],
  },
  {
    title: "Page d'accueil",
    fields: [
      { key: "hero_title", label: "Titre principal", help: "Chaque virgule crée un retour à la ligne animé." },
      { key: "hero_text", label: "Texte de présentation", type: "textarea" },
      { key: "about_text", label: "Texte de la section « Le ministère »", type: "textarea" },
    ],
  },
  {
    title: "Coordonnées officielles",
    fields: [
      { key: "address", label: "Adresse" },
      { key: "postal_box", label: "Boîte postale" },
      { key: "phone", label: "Téléphone" },
      { key: "email", label: "Adresse électronique" },
      { key: "hours", label: "Horaires d'accueil" },
    ],
  },
  {
    title: "Localisation",
    fields: [
      { key: "map_lat", label: "Latitude", help: "Ex. 12.1131" },
      { key: "map_lon", label: "Longitude", help: "Ex. 15.0491" },
      { key: "map_note", label: "Note sous la carte", type: "textarea" },
    ],
  },
  {
    title: "Réseaux sociaux officiels",
    fields: [
      { key: "social_facebook", label: "Facebook", help: "Adresse https:// complète. Laisser vide pour masquer." },
      { key: "social_x", label: "X (Twitter)" },
      { key: "social_youtube", label: "YouTube" },
      { key: "social_linkedin", label: "LinkedIn" },
    ],
  },
];

export const SETTING_KEYS = SETTING_GROUPS.flatMap((g) => g.fields.map((f) => f.key));
