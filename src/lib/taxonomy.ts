/**
 * Référentiels partagés entre le site public et l'administration :
 * catégories d'actualités, de documents, de médias et statuts de projets.
 */

export const NEWS_CATEGORIES = {
  actualite: "Actualité du ministère",
  communique: "Communiqué officiel",
  "visite-officielle": "Visite officielle",
  "rencontre-institutionnelle": "Rencontre institutionnelle",
  "mission-terrain": "Mission de terrain",
  "projet-environnemental": "Projet environnemental",
  evenement: "Événement",
  discours: "Discours et interventions",
} as const;
export type NewsCategory = keyof typeof NEWS_CATEGORIES;

export const DOCUMENT_CATEGORIES = {
  lois: "Lois",
  "decrets-arretes": "Décrets et arrêtés",
  "rapports-activite": "Rapports d'activités",
  "politiques-nationales": "Politiques nationales",
  "strategies-sectorielles": "Stratégies sectorielles",
  climat: "Changement climatique",
  "peche-aquaculture": "Pêche et aquaculture",
  publications: "Publications",
} as const;
export type DocumentCategory = keyof typeof DOCUMENT_CATEGORIES;

/** Regroupements utilisés par les entrées du menu Documentation. */
export const DOCUMENT_GROUPS: Record<string, { label: string; categories: DocumentCategory[] }> = {
  reglementaire: { label: "Textes réglementaires", categories: ["lois", "decrets-arretes"] },
};

export const MEDIA_CATEGORIES = {
  "missions-terrain": "Missions de terrain",
  "activites-ministre": "Activités du ministre",
  sensibilisation: "Campagnes de sensibilisation",
  reboisement: "Reboisement",
  peche: "Pêche",
  faune: "Protection de la faune",
  evenements: "Événements institutionnels",
} as const;

export const PROJECT_STATUS = {
  "en-preparation": "En préparation",
  "en-cours": "En cours",
  acheve: "Achevé",
} as const;

export const PROJECT_THEMES = {
  "terres-degradees": "Restauration des terres",
  reboisement: "Forêts et reboisement",
  "lac-tchad": "Bassin du lac Tchad",
  "peche-artisanale": "Pêche artisanale",
  aquaculture: "Aquaculture",
  climat: "Adaptation climatique",
  "ressources-naturelles": "Ressources naturelles",
} as const;

export const CONTACT_SERVICES = {
  information: "Demande d'information générale",
  autorisation: "Autorisations et permis (pêche, exploitation forestière)",
  evaluation: "Évaluation environnementale et études d'impact",
  signalement: "Signalement d'une atteinte à l'environnement",
  documentation: "Demande de documents administratifs",
  presse: "Relations presse et communication",
  partenariat: "Partenariats et coopération",
} as const;

export function label<T extends Record<string, string>>(map: T, key: string | null | undefined) {
  if (!key) return "";
  return (map as Record<string, string>)[key] ?? key;
}
