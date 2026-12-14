# Portail institutionnel du Ministère de l'Environnement, de la Pêche et du Développement Durable

Portail web officiel du ministère (République du Tchad) : site public et espace d'administration sécurisé
permettant aux équipes du ministère de publier et de mettre à jour l'ensemble des contenus.

> **Contenus de démonstration.** Le portail est livré avec des contenus de mise en page clairement signalés
> (mention « Démonstration », encadrés d'avertissement). Ils ne constituent ni des décisions, ni des statistiques,
> ni des textes officiels. Le nom, la photographie, la biographie et le message du ministre sont des champs
> à renseigner. Le tableau de bord de l'administration indique le nombre de contenus de démonstration restant
> en ligne : ils doivent tous être remplacés ou supprimés avant l'ouverture au public.

## Fonctionnalités

**Site public**

- Accueil : bandeau institutionnel République du Tchad, en-tête avec méga-menu, hero immersif (parallaxe,
  titre animé, diaporama), présentation, mot du ministre, huit domaines d'intervention, actualités, chiffres
  clés animés, projets en carrousel, agenda, documents récents, galerie, accès aux services.
- Arborescence complète : Le ministère, Le ministre, Environnement, Pêche et aquaculture, Développement durable,
  Actualités, Documentation, Contact, avec navigation latérale, fil d'Ariane et sommaire automatique.
- Actualités : catégories, recherche plein texte (insensible aux accents), pagination, page article avec
  partage et articles liés.
- Projets : filtres par thème, fiches détaillées (contexte, objectifs, zone, partenaires, activités, résultats).
- Galerie photo avec filtres et visionneuse plein écran (clavier, balayage tactile), médiathèque vidéo.
- Documentation : recherche avancée (mots-clés, catégorie, année, tri), aperçu et téléchargement avec compteur.
- Contact : coordonnées, formulaire protégé (pot de miel, délai minimal, limitation par adresse IP), carte
  OpenStreetMap, services aux citoyens.
- Recherche globale, plan du site, pages légales, `sitemap.xml`, `robots.txt`, données structurées JSON-LD.

**Administration** (`/admin`)

- Tableau de bord, gestion des actualités et communiqués, pages éditoriales, projets, domaines, agenda,
  photothèque et vidéos, documents (PDF, DOCX, XLSX), chiffres clés, menus de navigation, ministre,
  paramètres institutionnels (coordonnées, réseaux sociaux, carte), messages des usagers, utilisateurs,
  journal d'activité, changement de mot de passe.
- Éditeur Markdown avec aperçu ; images converties automatiquement en WebP.

### Rôles

| Module | Administrateur | Éditeur | Gestionnaire |
| --- | :---: | :---: | :---: |
| Actualités, pages, projets, domaines, ministre | oui | oui | non |
| Agenda, médias, documents | oui | oui | oui |
| Chiffres clés, messages des usagers | oui | non | oui |
| Menus, paramètres, utilisateurs, journal | oui | non | non |

## Architecture technique

- **Next.js 15** (App Router, composants serveur, actions serveur) et **TypeScript**.
- **PostgreSQL** via `pg`, requêtes SQL paramétrées (aucune concaténation de données utilisateur).
- **Framer Motion** pour les animations ; `prefers-reduced-motion` est respecté.
- CSS natif (`src/app/globals.css`, `src/app/admin/admin.css`), polices auto-hébergées (Source Serif 4, Public Sans).
- **sharp** pour la conversion des images ; `next/image` sert les formats AVIF et WebP.

```
db/                 schéma SQL et contenus initiaux
scripts/            migration, chargement des contenus, optimisation des images
public/images/      photographies d'illustration (WebP)
src/app/(site)/     pages publiques
src/app/admin/      espace d'administration et actions serveur
src/components/     composants du site, de l'administration et des animations
src/lib/            accès aux données, authentification, stockage, Markdown, permissions
storage/uploads/    fichiers téléversés (créé automatiquement, hors dépôt)
```

## Installation

Prérequis : Node.js 20 ou plus récent, PostgreSQL 14 ou plus récent.

```bash
# 1. Base de données (en tant que superutilisateur PostgreSQL)
createuser mepdd --pwprompt
createdb mepdd --owner mepdd
psql -d mepdd -c "CREATE EXTENSION IF NOT EXISTS unaccent;"

# 2. Configuration
cp .env.example .env
#   renseigner DATABASE_URL, générer AUTH_SECRET (openssl rand -base64 48),
#   définir SEED_ADMIN_EMAIL et SEED_ADMIN_PASSWORD

# 3. Dépendances, schéma et contenus initiaux
npm install
npm run db:setup

# 4. Lancement
npm run dev                       # développement : http://localhost:3000
npm run build && npm run start    # production
```

Scripts utiles : `npm run typecheck`, `npm run db:migrate`, `npm run db:seed`,
`npm run db:reset` (supprime et recrée toutes les données).

## Sécurité

- Mots de passe hachés avec bcrypt ; politique de mot de passe (10 caractères, majuscule, minuscule, chiffre).
- Session JWT signée dans un cookie `httpOnly`, `SameSite=Strict`, `Secure` en production, durée 8 heures ;
  révocation de toutes les sessions lors d'un changement de mot de passe ou de rôle.
- Verrouillage temporaire après 5 échecs de connexion ; journal d'audit de toutes les modifications.
- Contrôle des droits côté serveur dans chaque page et chaque action ; middleware de protection de `/admin`.
- Validation des formulaires (zod), échappement systématique du Markdown, liste blanche des liens.
- Vérification du type réel des fichiers téléversés, protection contre la traversée de répertoires.
- En-têtes de sécurité : CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`.

**En production, le portail doit être servi en HTTPS** (le cookie de session est marqué `Secure`).
Changez le mot de passe administrateur initial dès la première connexion.

## Mise en service : contenus à fournir par le ministère

1. Identité du ministre (Administration, Ministre) : nom, photographie officielle, message, biographie.
2. Coordonnées officielles (Administration, Paramètres) : adresse, téléphone, courriel, horaires, réseaux
   sociaux, position de la carte. Décocher « coordonnées provisoires ».
3. Pages institutionnelles : vérifier missions, organigramme, directions et organismes sous tutelle
   (les passages à confirmer sont signalés par un encadré).
4. Remplacer ou supprimer les actualités, projets, documents, chiffres clés et photos de démonstration.

## Crédits photographiques

Les photographies d'illustration proviennent d'Unsplash (licence Unsplash, usage libre). Elles servent à la
mise en page et doivent être remplacées par la photothèque officielle du ministère.
L'emblème affiché est une création graphique originale et non les armoiries officielles de la République.
