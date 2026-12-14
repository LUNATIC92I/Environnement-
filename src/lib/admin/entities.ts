/**
 * Configuration déclarative des contenus administrables.
 *
 * Chaque entité décrit sa table, ses champs (type, validation, aide) et
 * ses colonnes de liste. Le moteur générique (actions.ts, EntityForm,
 * pages /admin/[entity]) s'appuie exclusivement sur cette configuration :
 * les noms de tables et de colonnes ne proviennent jamais de l'utilisateur.
 */
import type { Permission } from "../permissions";
import { ROLE_LABELS } from "../permissions";
import { CONTACT_SERVICES, DOCUMENT_CATEGORIES, MEDIA_CATEGORIES, NEWS_CATEGORIES, PROJECT_STATUS, PROJECT_THEMES } from "../taxonomy";

export type FieldType =
  | "text"
  | "textarea"
  | "markdown"
  | "select"
  | "date"
  | "datetime"
  | "number"
  | "boolean"
  | "image"
  | "document"
  | "slug"
  | "email"
  | "password"
  | "url"
  | "parent";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: Record<string, string>;
  help?: string;
  max?: number;
  full?: boolean;
  default?: string | number | boolean;
  /** Champ présent uniquement en création. */
  createOnly?: boolean;
};

export type Column = { name: string; label: string; format?: "date" | "datetime" | "bool" | "option" | "image" | "status" };

export type Entity = {
  key: string;
  table: string;
  label: string;
  singular: string;
  feminine?: boolean;
  description: string;
  permission: Permission;
  fields: Field[];
  columns: Column[];
  orderBy: string;
  search: string[];
  titleField: string;
  publicUrl?: (row: Record<string, unknown>) => string | null;
  readOnly?: boolean;
  filters?: { name: string; label: string; options: Record<string, string> }[];
};

const demo: Field = { name: "is_demo", label: "Contenu de démonstration", type: "boolean", help: "Affiche la mention « Démonstration » sur le site. À décocher pour les contenus officiels." };

export const ENTITIES: Entity[] = [
  {
    key: "actualites",
    table: "news",
    label: "Actualités et communiqués",
    singular: "publication",
    feminine: true,
    description: "Actualités, communiqués officiels, visites, missions, événements, discours.",
    permission: "news",
    orderBy: "t.published_at DESC",
    search: ["title", "excerpt"],
    titleField: "title",
    publicUrl: (r) => `/actualites/${r.slug}`,
    filters: [
      { name: "category", label: "Catégorie", options: NEWS_CATEGORIES },
      { name: "status", label: "Statut", options: { brouillon: "Brouillon", publie: "Publié" } },
    ],
    columns: [
      { name: "image", label: "", format: "image" },
      { name: "title", label: "Titre" },
      { name: "category", label: "Catégorie", format: "option" },
      { name: "status", label: "Statut", format: "status" },
      { name: "published_at", label: "Date", format: "date" },
    ],
    fields: [
      { name: "title", label: "Titre", type: "text", required: true, max: 200, full: true },
      { name: "slug", label: "Adresse (slug)", type: "slug", help: "Générée automatiquement à partir du titre si laissée vide.", max: 120 },
      { name: "category", label: "Catégorie", type: "select", options: NEWS_CATEGORIES, required: true },
      { name: "excerpt", label: "Résumé", type: "textarea", required: true, max: 400, full: true, help: "Affiché dans les listes et sur les réseaux sociaux (400 caractères maximum)." },
      { name: "body", label: "Contenu de l'article", type: "markdown", required: true, full: true },
      { name: "image", label: "Image principale", type: "image" },
      { name: "image_credit", label: "Légende ou crédit photo", type: "text", max: 200 },
      { name: "location", label: "Lieu", type: "text", max: 120 },
      { name: "published_at", label: "Date de publication", type: "datetime", required: true, help: "Une date future programme la publication." },
      { name: "status", label: "Statut", type: "select", options: { brouillon: "Brouillon", publie: "Publié" }, required: true, default: "brouillon" },
      { name: "featured", label: "Mettre à la une", type: "boolean" },
      demo,
    ],
  },
  {
    key: "pages",
    table: "pages",
    label: "Pages",
    singular: "page",
    feminine: true,
    description: "Pages éditoriales des rubriques et pages d'information.",
    permission: "pages",
    orderBy: "t.section, t.position, t.id",
    search: ["title", "summary", "section"],
    titleField: "title",
    publicUrl: (r) => (r.slug === "index" ? `/${r.section}` : `/${r.section}/${r.slug}`),
    filters: [
      {
        name: "section",
        label: "Rubrique",
        options: {
          ministere: "Le ministère",
          ministre: "Le ministre",
          environnement: "Environnement",
          "peche-aquaculture": "Pêche et aquaculture",
          "developpement-durable": "Développement durable",
        },
      },
    ],
    columns: [
      { name: "title", label: "Titre" },
      { name: "section", label: "Rubrique" },
      { name: "slug", label: "Adresse" },
      { name: "published", label: "En ligne", format: "bool" },
      { name: "updated_at", label: "Modifiée le", format: "date" },
    ],
    fields: [
      { name: "title", label: "Titre", type: "text", required: true, max: 200, full: true },
      { name: "section", label: "Rubrique (segment d'URL)", type: "slug", required: true, max: 60, help: "Ex. : environnement, peche-aquaculture, mentions-legales." },
      { name: "slug", label: "Adresse de la page", type: "slug", required: true, max: 120, help: "« index » pour la page d'accueil de la rubrique." },
      { name: "summary", label: "Chapô", type: "textarea", required: true, max: 500, full: true },
      { name: "body", label: "Contenu", type: "markdown", required: true, full: true },
      { name: "image", label: "Image d'en-tête", type: "image" },
      { name: "position", label: "Ordre d'affichage", type: "number", default: 0 },
      { name: "aside_title", label: "Titre de l'encadré latéral", type: "text", max: 120 },
      { name: "aside_body", label: "Contenu de l'encadré latéral", type: "markdown", full: true },
      { name: "published", label: "Page en ligne", type: "boolean", default: true },
      demo,
    ],
  },
  {
    key: "projets",
    table: "projects",
    label: "Projets et initiatives",
    singular: "projet",
    description: "Fiches projets : objectifs, zone, partenaires, activités et résultats.",
    permission: "projects",
    orderBy: "t.position, t.id",
    search: ["title", "summary"],
    titleField: "title",
    publicUrl: (r) => `/projets/${r.slug}`,
    columns: [
      { name: "image", label: "", format: "image" },
      { name: "title", label: "Intitulé" },
      { name: "theme", label: "Thématique", format: "option" },
      { name: "status", label: "Statut", format: "option" },
      { name: "published", label: "En ligne", format: "bool" },
    ],
    fields: [
      { name: "title", label: "Intitulé du projet", type: "text", required: true, max: 200, full: true },
      { name: "slug", label: "Adresse (slug)", type: "slug", max: 120, help: "Générée automatiquement si laissée vide." },
      { name: "theme", label: "Thématique", type: "select", options: PROJECT_THEMES, required: true },
      { name: "status", label: "Statut", type: "select", options: PROJECT_STATUS, required: true },
      { name: "period", label: "Période", type: "text", max: 120 },
      { name: "summary", label: "Résumé", type: "textarea", required: true, max: 400, full: true },
      { name: "context", label: "Contexte", type: "markdown", full: true },
      { name: "objectives", label: "Objectifs", type: "markdown", full: true },
      { name: "zone", label: "Zone d'intervention", type: "textarea", max: 400 },
      { name: "partners", label: "Partenaires", type: "markdown", full: true },
      { name: "activities", label: "Activités", type: "markdown", full: true },
      { name: "results", label: "Résultats", type: "markdown", full: true },
      { name: "image", label: "Image", type: "image" },
      { name: "position", label: "Ordre d'affichage", type: "number", default: 0 },
      { name: "published", label: "Projet en ligne", type: "boolean", default: true },
      demo,
    ],
  },
  {
    key: "domaines",
    table: "domains",
    label: "Domaines d'intervention",
    singular: "domaine",
    description: "Les huit domaines présentés sur la page d'accueil.",
    permission: "domains",
    orderBy: "t.position, t.id",
    search: ["title"],
    titleField: "title",
    columns: [
      { name: "image", label: "", format: "image" },
      { name: "title", label: "Titre" },
      { name: "href", label: "Lien" },
      { name: "position", label: "Ordre" },
    ],
    fields: [
      { name: "title", label: "Titre", type: "text", required: true, max: 120, full: true },
      { name: "text", label: "Texte explicatif", type: "textarea", required: true, max: 300, full: true },
      { name: "href", label: "Lien vers la page détaillée", type: "url", required: true, max: 200, help: "Adresse interne, ex. /environnement/gestion-des-forets" },
      { name: "image", label: "Photographie", type: "image", required: true },
      { name: "position", label: "Ordre d'affichage", type: "number", default: 0 },
    ],
  },
  {
    key: "agenda",
    table: "events",
    label: "Agenda et événements",
    singular: "rendez-vous",
    description: "Agenda officiel du ministre et calendrier des événements.",
    permission: "events",
    orderBy: "t.starts_at DESC",
    search: ["title", "location"],
    titleField: "title",
    filters: [{ name: "kind", label: "Type", options: { agenda: "Agenda du ministre", evenement: "Événement" } }],
    columns: [
      { name: "title", label: "Intitulé" },
      { name: "kind", label: "Type", format: "option" },
      { name: "starts_at", label: "Début", format: "datetime" },
      { name: "location", label: "Lieu" },
      { name: "published", label: "En ligne", format: "bool" },
    ],
    fields: [
      { name: "title", label: "Intitulé", type: "text", required: true, max: 200, full: true },
      { name: "kind", label: "Type", type: "select", options: { agenda: "Agenda du ministre", evenement: "Événement" }, required: true },
      { name: "location", label: "Lieu", type: "text", max: 160 },
      { name: "starts_at", label: "Début", type: "datetime", required: true },
      { name: "ends_at", label: "Fin", type: "datetime" },
      { name: "description", label: "Description", type: "textarea", max: 1000, full: true },
      { name: "published", label: "En ligne", type: "boolean", default: true },
      demo,
    ],
  },
  {
    key: "medias",
    table: "media",
    label: "Photothèque et vidéos",
    singular: "média",
    description: "Photographies de la galerie et vidéos de la médiathèque.",
    permission: "media",
    orderBy: "t.position, t.created_at DESC",
    search: ["title", "caption"],
    titleField: "title",
    filters: [
      { name: "kind", label: "Type", options: { photo: "Photographie", video: "Vidéo" } },
      { name: "category", label: "Thème", options: MEDIA_CATEGORIES },
    ],
    columns: [
      { name: "src", label: "", format: "image" },
      { name: "title", label: "Titre" },
      { name: "kind", label: "Type", format: "option" },
      { name: "category", label: "Thème", format: "option" },
      { name: "published", label: "En ligne", format: "bool" },
    ],
    fields: [
      { name: "title", label: "Titre", type: "text", required: true, max: 160, full: true },
      { name: "kind", label: "Type", type: "select", options: { photo: "Photographie", video: "Vidéo" }, required: true, default: "photo" },
      { name: "category", label: "Thème", type: "select", options: MEDIA_CATEGORIES, required: true },
      { name: "src", label: "Image (photo ou vignette vidéo)", type: "image", help: "Obligatoire pour une photographie. Formats JPEG, PNG ou WebP, convertis automatiquement." },
      { name: "video_url", label: "Lien YouTube (vidéos)", type: "url", max: 300, help: "Ex. https://www.youtube.com/watch?v=…" },
      { name: "caption", label: "Légende", type: "textarea", max: 400, full: true },
      { name: "credit", label: "Crédit", type: "text", max: 120 },
      { name: "taken_at", label: "Date de prise de vue", type: "date" },
      { name: "position", label: "Ordre d'affichage", type: "number", default: 0 },
      { name: "published", label: "En ligne", type: "boolean", default: true },
      demo,
    ],
  },
  {
    key: "documents",
    table: "documents",
    label: "Documents",
    singular: "document",
    description: "Textes réglementaires, rapports et publications téléchargeables (PDF, DOCX, XLSX).",
    permission: "documents",
    orderBy: "t.published_on DESC, t.id DESC",
    search: ["title", "description", "reference"],
    titleField: "title",
    filters: [{ name: "category", label: "Catégorie", options: DOCUMENT_CATEGORIES }],
    columns: [
      { name: "title", label: "Titre" },
      { name: "category", label: "Catégorie", format: "option" },
      { name: "published_on", label: "Publication", format: "date" },
      { name: "downloads", label: "Téléchargements" },
      { name: "published", label: "En ligne", format: "bool" },
    ],
    fields: [
      { name: "title", label: "Titre", type: "text", required: true, max: 250, full: true },
      { name: "category", label: "Catégorie", type: "select", options: DOCUMENT_CATEGORIES, required: true },
      { name: "reference", label: "Référence officielle", type: "text", max: 160, help: "Numéro du texte, date de signature, etc." },
      { name: "published_on", label: "Date de publication", type: "date", required: true },
      { name: "description", label: "Description", type: "textarea", max: 600, full: true },
      { name: "file_path", label: "Fichier", type: "document", required: true, help: "PDF, DOCX ou XLSX, 25 Mo maximum." },
      { name: "published", label: "En ligne", type: "boolean", default: true },
      demo,
    ],
  },
  {
    key: "statistiques",
    table: "stats",
    label: "Chiffres clés",
    singular: "indicateur",
    description: "Indicateurs affichés sous forme de compteurs animés sur l'accueil.",
    permission: "stats",
    orderBy: "t.position, t.id",
    search: ["label"],
    titleField: "label",
    columns: [
      { name: "label", label: "Indicateur" },
      { name: "value", label: "Valeur" },
      { name: "unit", label: "Unité" },
      { name: "is_official", label: "Officielle", format: "bool" },
      { name: "year", label: "Année" },
    ],
    fields: [
      { name: "label", label: "Intitulé", type: "text", required: true, max: 120, full: true },
      { name: "value", label: "Valeur", type: "number", help: "Laisser vide pour afficher « Donnée à publier »." },
      { name: "unit", label: "Unité", type: "text", max: 20, help: "Ex. : ha, km², %" },
      { name: "description", label: "Description", type: "textarea", max: 240, full: true },
      { name: "source", label: "Source", type: "text", max: 160 },
      { name: "year", label: "Année de référence", type: "number" },
      { name: "is_official", label: "Donnée officielle validée", type: "boolean", help: "Si décoché, la mention « Valeur indicative non officielle » est affichée." },
      { name: "position", label: "Ordre d'affichage", type: "number", default: 0 },
    ],
  },
  {
    key: "menus",
    table: "menu_items",
    label: "Menus de navigation",
    singular: "entrée de menu",
    feminine: true,
    description: "Rubriques et sous-rubriques du menu principal.",
    permission: "menus",
    orderBy: "COALESCE(p.position, t.position), COALESCE(t.parent_id, t.id), t.parent_id NULLS FIRST, t.position, t.id",
    search: ["label", "href"],
    titleField: "label",
    columns: [
      { name: "label", label: "Libellé" },
      { name: "href", label: "Lien" },
      { name: "parent_label", label: "Rubrique parente" },
      { name: "position", label: "Ordre" },
      { name: "visible", label: "Visible", format: "bool" },
    ],
    fields: [
      { name: "label", label: "Libellé", type: "text", required: true, max: 80 },
      { name: "href", label: "Lien", type: "url", required: true, max: 200, help: "Adresse interne (/environnement) ou externe (https://…)." },
      { name: "parent_id", label: "Rubrique parente", type: "parent", help: "Laisser vide pour une rubrique de premier niveau." },
      { name: "description", label: "Description courte", type: "text", max: 200, full: true },
      { name: "position", label: "Ordre d'affichage", type: "number", default: 0 },
      { name: "visible", label: "Visible", type: "boolean", default: true },
    ],
  },
  {
    key: "utilisateurs",
    table: "users",
    label: "Utilisateurs",
    singular: "utilisateur",
    description: "Comptes de l'espace d'administration et rôles associés.",
    permission: "users",
    orderBy: "t.name",
    search: ["name", "email"],
    titleField: "name",
    columns: [
      { name: "name", label: "Nom" },
      { name: "email", label: "Courriel" },
      { name: "role", label: "Rôle", format: "option" },
      { name: "active", label: "Actif", format: "bool" },
      { name: "last_login_at", label: "Dernière connexion", format: "datetime" },
    ],
    fields: [
      { name: "name", label: "Nom complet", type: "text", required: true, max: 120 },
      { name: "email", label: "Adresse électronique", type: "email", required: true, max: 160 },
      { name: "role", label: "Rôle", type: "select", options: ROLE_LABELS, required: true },
      { name: "password", label: "Mot de passe", type: "password", help: "10 caractères minimum, avec majuscule, minuscule et chiffre. Laisser vide pour conserver le mot de passe actuel." },
      { name: "active", label: "Compte actif", type: "boolean", default: true },
    ],
  },
  {
    key: "messages",
    table: "messages",
    label: "Messages des usagers",
    singular: "message",
    description: "Demandes reçues via le formulaire de contact.",
    permission: "messages",
    orderBy: "t.created_at DESC",
    search: ["name", "email", "subject", "body"],
    titleField: "subject",
    readOnly: true,
    filters: [
      { name: "status", label: "Statut", options: { nouveau: "Nouveau", "en-cours": "En cours", traite: "Traité" } },
      { name: "service", label: "Objet", options: CONTACT_SERVICES },
    ],
    columns: [
      { name: "subject", label: "Sujet" },
      { name: "name", label: "Expéditeur" },
      { name: "service", label: "Objet", format: "option" },
      { name: "status", label: "Statut", format: "option" },
      { name: "created_at", label: "Reçu le", format: "datetime" },
    ],
    fields: [{ name: "status", label: "Statut de traitement", type: "select", options: { nouveau: "Nouveau", "en-cours": "En cours", traite: "Traité" }, required: true }],
  },
];

export function getEntity(key: string) {
  return ENTITIES.find((e) => e.key === key) ?? null;
}

/** Libellé d'une valeur d'option (catégorie, statut…) pour une colonne. */
export function optionLabel(entity: Entity, column: string, value: unknown) {
  const field = entity.fields.find((f) => f.name === column);
  const filter = entity.filters?.find((f) => f.name === column);
  const opts = field?.options ?? filter?.options;
  return opts?.[String(value)] ?? String(value ?? "");
}
