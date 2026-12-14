/**
 * Matrice des rôles et des permissions de l'espace d'administration.
 *
 *  - Administrateur : accès complet (utilisateurs, menus, paramètres, journal).
 *  - Éditeur        : production éditoriale (actualités, pages, projets,
 *                     domaines, ministre, agenda, médias, documents).
 *  - Gestionnaire   : ressources (médias, documents, statistiques, agenda,
 *                     messages des usagers).
 */
export type Role = "administrateur" | "editeur" | "gestionnaire";

export const ROLE_LABELS: Record<Role, string> = {
  administrateur: "Administrateur",
  editeur: "Éditeur",
  gestionnaire: "Gestionnaire",
};

export type Permission =
  | "news"
  | "pages"
  | "projects"
  | "domains"
  | "minister"
  | "events"
  | "media"
  | "documents"
  | "stats"
  | "messages"
  | "menus"
  | "settings"
  | "users"
  | "audit";

const MATRIX: Record<Role, Permission[]> = {
  administrateur: ["news", "pages", "projects", "domains", "minister", "events", "media", "documents", "stats", "messages", "menus", "settings", "users", "audit"],
  editeur: ["news", "pages", "projects", "domains", "minister", "events", "media", "documents"],
  gestionnaire: ["media", "documents", "stats", "events", "messages"],
};

export function can(role: Role | undefined | null, permission: Permission) {
  if (!role) return false;
  return MATRIX[role]?.includes(permission) ?? false;
}

export function permissionsOf(role: Role) {
  return MATRIX[role];
}
