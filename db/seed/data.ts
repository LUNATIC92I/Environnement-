/**
 * Données initiales du portail. Tous les contenus marqués is_demo sont des
 * exemples de mise en page : ils ne décrivent ni décisions, ni statistiques,
 * ni réalisations officielles et doivent être remplacés.
 */

export const settings: Record<string, string> = {
  site_name: "Ministère de l'Environnement, de la Pêche et du Développement Durable",
  short_name: "MEPDD",
  hero_title: "Préserver notre environnement, valoriser nos ressources, construire un avenir durable.",
  hero_text:
    "Le ministère conduit la politique nationale de protection de l'environnement, de gestion des ressources halieutiques et de développement durable, au service des populations et des générations futures.",
  about_text:
    "Forêts, faune, eaux, sols et climat : le ministère protège les milieux naturels dont dépend la vie quotidienne des Tchadiens, organise une exploitation durable de la pêche et accompagne la transition vers une économie plus sobre et plus résiliente.",
  footer_about:
    "Institution gouvernementale chargée de la protection de l'environnement, de la gestion durable des ressources halieutiques et de la promotion du développement durable en République du Tchad.",
  address: "N'Djamena, République du Tchad (adresse précise à renseigner)",
  postal_box: "Boîte postale à renseigner",
  phone: "+235 00 00 00 00",
  email: "contact@exemple.td",
  hours: "Du lundi au vendredi, de 7 h 30 à 15 h 30",
  contact_placeholder: "1",
  map_lat: "12.1131",
  map_lon: "15.0491",
  map_note: "Position indicative du centre de N'Djamena, à ajuster sur l'emplacement exact du ministère depuis l'administration.",
  social_facebook: "https://www.facebook.com/",
  social_x: "https://x.com/",
  social_youtube: "https://www.youtube.com/",
  social_linkedin: "",
};

export const minister = {
  full_name: "Nom du ministre à renseigner",
  title: "Ministre de l'Environnement, de la Pêche et du Développement Durable",
  photo: null as string | null,
  message_title: "Protéger nos ressources naturelles, c'est protéger l'avenir de chaque famille tchadienne.",
  message_excerpt: `Le présent texte est un contenu provisoire de mise en page. Il illustre la place réservée au message du ministre et doit être remplacé par le texte officiel validé par le cabinet.

Il présentera la vision du ministère, ses priorités pour la protection de l'environnement, le développement durable de la pêche et l'adaptation au changement climatique, ainsi que l'invitation adressée aux citoyens et aux partenaires à s'engager à ses côtés.`,
  message_body: `!!! Texte provisoire. Ce contenu ne constitue pas une déclaration du ministre. Il présente la structure recommandée pour le message officiel, à saisir dans l'espace d'administration.

## Introduction

Le message s'ouvre généralement par une adresse aux citoyens et aux partenaires, et rappelle le sens de la mission confiée au ministère : préserver le patrimoine naturel national et en faire un levier de développement.

## Les enjeux

Cette partie expose les grands défis environnementaux du pays : dégradation des terres et désertification, pression sur les forêts et le bois-énergie, préservation du lac Tchad et des zones humides, conservation de la faune, effets du changement climatique sur les populations.

## Les priorités de l'action ministérielle

Le ministre y présente les orientations retenues, par exemple :

- la restauration des terres et le reboisement ;
- la gestion durable des pêcheries et le développement de l'aquaculture ;
- le renforcement des aires protégées et de la lutte contre le braconnage ;
- l'adaptation au changement climatique et la mobilisation des financements ;
- l'éducation environnementale et la participation des jeunes.

## L'appel à l'engagement

Le message se conclut par un appel à la mobilisation de tous : administrations, collectivités, communautés, secteur privé, société civile et partenaires techniques et financiers.`,
  biography: `## Identité

- **Nom et prénoms** : à renseigner
- **Fonction** : Ministre de l'Environnement, de la Pêche et du Développement Durable
- **Date de nomination** : à renseigner (référence du décret de nomination)

## Formation

À compléter : diplômes, établissements et domaines de spécialisation.

## Parcours professionnel

À compléter : fonctions occupées dans l'administration, le secteur privé, les organisations internationales ou la société civile, dans l'ordre chronologique.

## Engagements et distinctions

À compléter : responsabilités associatives, publications, distinctions honorifiques.

!!! Toutes les informations biographiques doivent être fournies et validées par le cabinet du ministre avant publication.`,
};

/** Menu : [libellé, lien, description, enfants]. */
type M = [string, string, string?, [string, string, string?][]?];
export const menu: M[] = [
  ["Accueil", "/"],
  [
    "Le ministère",
    "/ministere",
    "L'institution, ses missions, son organisation et les organismes placés sous sa tutelle.",
    [
      ["Présentation du ministère", "/ministere/presentation-du-ministere", "Vocation et piliers d'action"],
      ["Missions et attributions", "/ministere/missions-et-attributions", "Le champ de compétence"],
      ["Organisation administrative", "/ministere/organisation-administrative", "Structure et organigramme"],
      ["Cabinet du ministre", "/ministere/cabinet-du-ministre", "Conseil et coordination"],
      ["Directions générales", "/ministere/directions-generales", "Les services techniques"],
      ["Organismes sous tutelle", "/ministere/organismes-sous-tutelle", "Établissements rattachés"],
    ],
  ],
  [
    "Le ministre",
    "/ministre",
    "Biographie, message, agenda officiel et interventions publiques du ministre.",
    [
      ["Biographie", "/ministre/biographie", "Parcours et fonctions"],
      ["Mot du ministre", "/ministre/mot-du-ministre", "Vision et priorités"],
      ["Agenda officiel", "/ministre/agenda", "Rendez-vous publics"],
      ["Discours et interventions", "/ministre/discours", "Allocutions officielles"],
    ],
  ],
  [
    "Environnement",
    "/environnement",
    "Forêts, biodiversité, aires protégées, climat et lutte contre la désertification.",
    [
      ["Protection de l'environnement", "/environnement/protection-de-l-environnement", "Pollutions et écosystèmes"],
      ["Gestion des forêts", "/environnement/gestion-des-forets", "Aménagement et reboisement"],
      ["Lutte contre la désertification", "/environnement/lutte-contre-la-desertification", "Grande Muraille Verte"],
      ["Changement climatique", "/environnement/changement-climatique", "Adaptation et atténuation"],
      ["Protection de la biodiversité", "/environnement/protection-de-la-biodiversite", "Faune et flore"],
      ["Gestion des aires protégées", "/environnement/gestion-des-aires-protegees", "Parcs et réserves"],
      ["Évaluation environnementale", "/environnement/evaluation-environnementale", "Études d'impact"],
    ],
  ],
  [
    "Pêche et aquaculture",
    "/peche-aquaculture",
    "Gestion durable des pêcheries continentales et développement de la pisciculture.",
    [
      ["Politique nationale de la pêche", "/peche-aquaculture/politique-nationale-de-la-peche", "Objectifs et orientations"],
      ["Pêche continentale", "/peche-aquaculture/peche-continentale", "Lacs, fleuves et plaines"],
      ["Développement de l'aquaculture", "/peche-aquaculture/developpement-de-l-aquaculture", "Pisciculture"],
      ["Protection des ressources halieutiques", "/peche-aquaculture/protection-des-ressources-halieutiques", "Frayères et stocks"],
      ["Réglementation et autorisations", "/peche-aquaculture/reglementation-et-autorisations", "Permis et agréments"],
      ["Projets de développement", "/peche-aquaculture/projets-de-developpement", "Programmes en cours"],
    ],
  ],
  [
    "Développement durable",
    "/developpement-durable",
    "Stratégie nationale, transition écologique, économie verte et éducation environnementale.",
    [
      ["Stratégie nationale", "/developpement-durable/strategie-nationale-de-developpement-durable", "Cadre de référence"],
      ["Transition écologique", "/developpement-durable/transition-ecologique", "Énergie, villes, agriculture"],
      ["Économie verte", "/developpement-durable/economie-verte", "Filières et emplois verts"],
      ["Gestion durable des ressources naturelles", "/developpement-durable/gestion-durable-des-ressources-naturelles", "Terres, eaux, pâturages"],
      ["Éducation environnementale", "/developpement-durable/education-environnementale", "Sensibilisation"],
      ["Objectifs de développement durable", "/developpement-durable/objectifs-de-developpement-durable", "Agenda 2030"],
    ],
  ],
  [
    "Actualités",
    "/actualites",
    "Communiqués, actualités, événements et ressources multimédias du ministère.",
    [
      ["Communiqués officiels", "/actualites?categorie=communique", "Annonces et communiqués de presse"],
      ["Actualités du ministère", "/actualites?categorie=actualite", "La vie de l'institution"],
      ["Événements", "/actualites/evenements", "Calendrier et comptes rendus"],
      ["Galerie photographique", "/galerie", "Le terrain en images"],
      ["Médiathèque", "/mediatheque", "Vidéos et ressources"],
    ],
  ],
  [
    "Documentation",
    "/documentation",
    "Textes réglementaires, rapports, politiques nationales et publications téléchargeables.",
    [
      ["Textes réglementaires", "/documentation?groupe=reglementaire", "Lois, décrets et arrêtés"],
      ["Lois et décrets", "/documentation?categorie=lois", "Textes législatifs"],
      ["Rapports annuels", "/documentation?categorie=rapports-activite", "Bilans d'activités"],
      ["Politiques nationales", "/documentation?categorie=politiques-nationales", "Politiques et stratégies"],
      ["Publications", "/documentation?categorie=publications", "Guides et études"],
      ["Documents téléchargeables", "/documentation", "L'ensemble des documents"],
    ],
  ],
  [
    "Contact",
    "/contact",
    "Coordonnées, formulaire de contact, localisation et services aux citoyens.",
    [
      ["Coordonnées", "/contact#coordonnees", "Adresse, téléphone, horaires"],
      ["Formulaire de contact", "/contact#formulaire", "Écrire au ministère"],
      ["Localisation", "/contact#localisation", "Plan d'accès"],
      ["Services aux citoyens", "/contact#services", "Vos démarches"],
    ],
  ],
];

export const domains = [
  ["Protection des écosystèmes", "Préserver les zones humides, les oasis, les forêts galeries et les massifs sahariens qui rendent des services essentiels aux populations.", "/images/foret-brume.webp", "/environnement/protection-de-l-environnement"],
  ["Gestion des ressources forestières", "Aménager les forêts, encadrer l'exploitation du bois et promouvoir la gestion communautaire des terroirs boisés.", "/images/racines.webp", "/environnement/gestion-des-forets"],
  ["Préservation de la faune et de la flore", "Protéger les espèces emblématiques, lutter contre le braconnage et associer les riverains à la conservation.", "/images/girafe.webp", "/environnement/protection-de-la-biodiversite"],
  ["Développement de la pêche", "Organiser une pêche continentale durable, rentable et respectueuse du renouvellement des stocks.", "/images/poissons.webp", "/peche-aquaculture/peche-continentale"],
  ["Aquaculture et pisciculture", "Accompagner les pisciculteurs, de la production d'alevins à la commercialisation.", "/images/eau-mains.webp", "/peche-aquaculture/developpement-de-l-aquaculture"],
  ["Lutte contre le changement climatique", "Renforcer la résilience des populations et engager le pays sur une trajectoire sobre en carbone.", "/images/dunes.webp", "/environnement/changement-climatique"],
  ["Protection du lac Tchad", "Sauvegarder un écosystème unique et partagé, ressource vitale pour des millions de personnes.", "/images/plan-eau.webp", "/environnement/protection-du-lac-tchad"],
  ["Développement durable", "Concilier croissance économique, équité sociale et préservation des ressources naturelles.", "/images/solaire.webp", "/developpement-durable"],
] as const;

/** Statistiques de démonstration : affichées avec la mention « non officielle ». */
export const stats = [
  ["Superficies forestières protégées", 1250000, "ha", "Forêts classées et aires protégées sous gestion."],
  ["Projets environnementaux", 42, null, "Projets suivis par les services du ministère."],
  ["Initiatives de reboisement", 180, null, "Campagnes et chantiers de plantation recensés."],
  ["Zones de protection de la biodiversité", 24, null, "Parcs, réserves et sites d'importance écologique."],
  ["Initiatives liées à la pêche", 65, null, "Actions d'appui aux pêcheurs et pisciculteurs."],
  ["Programmes de développement durable", 15, null, "Programmes nationaux et régionaux en cours."],
] as const;

const day = 86400000;
export const daysAgo = (n: number) => new Date(Date.now() - n * day);
export const daysAhead = (n: number, hour = 9) => {
  const d = new Date(Date.now() + n * day);
  d.setUTCHours(hour - 1, 0, 0, 0); // heure de N'Djamena (UTC+1)
  return d;
};

export const news = [
  {
    slug: "mise-en-ligne-du-portail-institutionnel",
    title: "Mise en ligne du nouveau portail institutionnel du ministère",
    category: "communique",
    image: "/images/savane-acacia.webp",
    days: 2,
    featured: true,
    excerpt:
      "Le ministère se dote d'un portail modernisé pour informer les citoyens, faciliter l'accès aux documents officiels et rendre compte de son action.",
    body: `Le nouveau portail du Ministère de l'Environnement, de la Pêche et du Développement Durable est accessible au public. Il rassemble en un point unique l'information relative aux missions du ministère, à ses projets, à ses publications et aux démarches des usagers.

## Une information plus accessible

Le portail propose une navigation organisée autour des grands domaines d'intervention du ministère : environnement, pêche et aquaculture, développement durable. Chaque rubrique présente les enjeux, les politiques conduites et les services proposés.

## Des documents en libre accès

L'espace Documentation permet de consulter et de télécharger les textes réglementaires, rapports et publications, avec un moteur de recherche par catégorie, année et mot-clé.

## Un canal de contact sécurisé

Un formulaire permet aux citoyens, aux professionnels et aux partenaires d'adresser leurs demandes au service compétent.

!!! Ce communiqué est un exemple de démonstration. Il doit être remplacé ou validé par le service de la communication avant la mise en production.`,
  },
  {
    slug: "mission-de-terrain-gommeraies",
    title: "Mission de terrain auprès des producteurs de gomme arabique",
    category: "mission-terrain",
    image: "/images/acacia-brume.webp",
    days: 6,
    location: "Zone sahélienne",
    excerpt:
      "Une équipe technique s'est rendue dans plusieurs gommeraies pour échanger avec les producteurs sur la régénération des peuplements et l'amélioration des revenus.",
    body: `Une délégation des services techniques du ministère a effectué une mission de terrain auprès des communautés productrices de gomme arabique. Cette mission visait à recueillir les attentes des producteurs et à évaluer l'état des peuplements d'acacias.

## Des échanges avec les producteurs

Les échanges ont porté sur les techniques de saignée, la protection des jeunes arbres, la gestion des feux de brousse et l'organisation de la commercialisation.

## Des pistes d'action

La mission a permis d'identifier plusieurs pistes : appui à la régénération naturelle assistée, formation aux bonnes pratiques de récolte, structuration des groupements de producteurs.

Ce type de mission illustre l'approche du ministère, fondée sur le dialogue avec les acteurs locaux et la valorisation durable des produits forestiers non ligneux.`,
  },
  {
    slug: "atelier-cogestion-pecheries",
    title: "Atelier sur la cogestion des pêcheries continentales",
    category: "rencontre-institutionnelle",
    image: "/images/seminaire.webp",
    days: 12,
    location: "N'Djamena",
    excerpt:
      "Représentants de l'administration, organisations de pêcheurs et partenaires techniques ont échangé sur les modalités de gestion concertée des plans d'eau.",
    body: `Un atelier de réflexion consacré à la cogestion des pêcheries a réuni des cadres du ministère, des représentants des organisations de pêcheurs et de transformatrices, ainsi que des partenaires techniques.

## Les thèmes abordés

- le rôle des comités locaux de gestion des pêches ;
- la définition concertée des zones et périodes de repos biologique ;
- le suivi des captures et le partage de l'information ;
- la surveillance participative des plans d'eau.

## Les prochaines étapes

Les participants ont formulé des recommandations qui alimenteront les travaux de révision des outils de gestion des pêcheries.`,
  },
  {
    slug: "sensibilisation-gestion-des-dechets",
    title: "Sensibilisation des élèves à la gestion des déchets plastiques",
    category: "actualite",
    image: "/images/mains-plant.webp",
    days: 19,
    excerpt:
      "Des animations pédagogiques ont été organisées dans des établissements scolaires pour sensibiliser les élèves au tri et à la réduction des déchets.",
    body: `Dans le cadre de ses activités d'éducation environnementale, le ministère a organisé des séances de sensibilisation dans des établissements scolaires.

## Apprendre en agissant

Les élèves ont participé à des ateliers sur le cycle de vie des déchets, la pollution plastique et les gestes simples permettant de réduire les déchets au quotidien. Des opérations de nettoyage des abords des écoles ont prolongé ces séances.

## Des clubs environnement

Les établissements volontaires sont encouragés à créer des clubs environnement, relais permanents des messages de sensibilisation auprès des élèves et de leurs familles.`,
  },
  {
    slug: "visite-pepiniere-forestiere",
    title: "Visite d'une pépinière forestière en préparation de la campagne de plantation",
    category: "visite-officielle",
    image: "/images/pepiniere.webp",
    days: 27,
    excerpt:
      "La visite a permis de faire le point sur la production de plants et sur la préparation de la prochaine campagne de reboisement.",
    body: `Une visite a été organisée dans une pépinière forestière afin d'évaluer l'état de préparation de la campagne de plantation.

## La production de plants

Les responsables de la pépinière ont présenté les espèces produites, parmi lesquelles des essences locales adaptées aux conditions sahéliennes et soudaniennes, ainsi que des espèces fruitières.

## Réussir les plantations

L'accent a été mis sur le choix des sites, la préparation des trous de plantation, le calendrier en fonction des premières pluies et, surtout, le suivi des plants après leur mise en terre, condition essentielle de leur survie.`,
  },
  {
    slug: "projet-restauration-terres-lancement",
    title: "Présentation d'un programme de restauration des terres dégradées",
    category: "projet-environnemental",
    image: "/images/champs.webp",
    days: 35,
    excerpt:
      "Le programme vise à réhabiliter des terres agricoles et pastorales dégradées en associant les communautés aux travaux de restauration.",
    body: `Un programme de restauration des terres a été présenté aux acteurs concernés : services techniques, autorités locales, organisations paysannes et partenaires.

## Les objectifs

Le programme prévoit la réalisation d'ouvrages de conservation des eaux et des sols, la régénération naturelle assistée et la plantation d'espèces utiles, en lien avec l'initiative de la Grande Muraille Verte.

## Une démarche participative

Les sites d'intervention sont identifiés avec les communautés, qui participent aux travaux et à la gestion des espaces restaurés.

La fiche complète est disponible dans la rubrique [Projets](/projets).`,
  },
  {
    slug: "journee-mondiale-zones-humides",
    title: "Les zones humides à l'honneur lors de la journée mondiale",
    category: "evenement",
    image: "/images/martin-pecheur.webp",
    days: 44,
    excerpt:
      "Lacs, mares et plaines inondables jouent un rôle essentiel pour la pêche, l'élevage et la biodiversité. Retour sur les activités de sensibilisation organisées.",
    body: `Célébrée chaque année le 2 février, la Journée mondiale des zones humides rappelle l'importance de ces milieux pour l'eau, l'alimentation et la biodiversité.

## Des milieux essentiels

Au Tchad, les zones humides comprennent le lac Tchad, les lacs Fitri et Iro, les plaines d'inondation du Logone et du Chari et de nombreuses mares. Elles constituent des frayères pour les poissons, des pâturages de saison sèche et des haltes pour les oiseaux migrateurs.

## Sensibiliser

Des activités d'information ont été proposées au public pour faire connaître les services rendus par ces écosystèmes et les menaces qui pèsent sur eux.`,
  },
  {
    slug: "avis-aux-usagers-orientation",
    title: "Avis aux usagers : orientation des demandes vers les services compétents",
    category: "communique",
    image: "/images/signature.webp",
    days: 52,
    excerpt:
      "Le ministère rappelle les canaux à utiliser pour adresser une demande d'information, d'autorisation ou un signalement.",
    body: `Afin d'assurer un traitement rapide des demandes, le ministère invite les usagers à utiliser les canaux suivants :

- le **formulaire de contact** du portail, en précisant l'objet de la demande ;
- les **délégations provinciales** pour les démarches de proximité ;
- le **secrétariat** du ministère pour les courriers officiels.

Les usagers sont invités à exiger un reçu officiel pour tout paiement de droits ou de redevances.

!!! Avis de démonstration, à valider par le service de la communication.`,
  },
  {
    slug: "modele-allocution-journee-environnement",
    title: "Modèle de fiche : allocution à l'occasion de la Journée mondiale de l'environnement",
    category: "discours",
    image: "/images/micro.webp",
    days: 60,
    excerpt:
      "Fiche de démonstration présentant la mise en forme d'un discours officiel. Le texte de l'allocution sera publié après validation par le cabinet.",
    body: `!!! Fiche modèle. Aucun propos n'est attribué au ministre. Le texte officiel de l'allocution doit être saisi par le service de la communication après validation.

## Contexte

Indiquer ici l'événement, la date, le lieu et le public auquel l'allocution s'adresse.

## Texte de l'allocution

Le texte intégral, tel que prononcé, sera publié dans cette section.

## Ressources associées

Photographies, vidéo et documents liés à l'événement peuvent être ajoutés en complément.`,
  },
];

export const events = [
  { title: "Réunion de coordination avec les délégués provinciaux", kind: "agenda", ahead: 6, hour: 9, location: "N'Djamena, siège du ministère", description: "Point d'étape sur la préparation de la campagne de plantation et sur la surveillance des pêcheries." },
  { title: "Audience accordée aux partenaires techniques et financiers", kind: "agenda", ahead: 11, hour: 10, location: "N'Djamena", description: "Échanges sur les programmes de restauration des terres et d'adaptation au changement climatique." },
  { title: "Mission de terrain dans le bassin du lac Tchad", kind: "agenda", ahead: 20, hour: 8, location: "Province du Lac", description: "Rencontre avec les organisations de pêcheurs et visite de sites de débarquement." },
  { title: "Comité de suivi des projets du ministère", kind: "agenda", ahead: -15, hour: 9, location: "N'Djamena", description: "Revue semestrielle de l'avancement des projets." },
  { title: "Journée mondiale des zones humides", kind: "evenement", date: "02-02", location: "Journée internationale", description: "Journée célébrée chaque 2 février pour sensibiliser à l'importance des zones humides." },
  { title: "Journée internationale des forêts", kind: "evenement", date: "03-21", location: "Journée internationale", description: "Journée proclamée par les Nations unies et célébrée chaque 21 mars." },
  { title: "Journée mondiale de l'eau", kind: "evenement", date: "03-22", location: "Journée internationale", description: "Journée célébrée chaque 22 mars, consacrée à la gestion durable des ressources en eau douce." },
  { title: "Journée mondiale de l'environnement", kind: "evenement", date: "06-05", location: "Journée internationale", description: "Principale journée des Nations unies pour la sensibilisation et l'action en faveur de l'environnement, chaque 5 juin." },
  { title: "Journée mondiale de lutte contre la désertification et la sécheresse", kind: "evenement", date: "06-17", location: "Journée internationale", description: "Journée célébrée chaque 17 juin, au cœur des enjeux sahéliens." },
] as const;

const P = (s: string) => s.trim();
export const projects = [
  {
    slug: "restauration-des-terres-degradees",
    title: "Restauration des terres dégradées en zone sahélienne",
    theme: "terres-degradees",
    status: "en-cours",
    image: "/images/champs.webp",
    summary: "Réhabiliter des terres agricoles et pastorales par des techniques de conservation des eaux et des sols et la régénération de la végétation.",
    zone: "Bande sahélienne\nSites à préciser",
    period: "Calendrier à renseigner",
    context: P(`La dégradation des terres réduit les rendements agricoles et la disponibilité des pâturages. Elle accentue la vulnérabilité des ménages ruraux face aux sécheresses. Le projet s'inscrit dans la mise en œuvre de la Grande Muraille Verte.`),
    objectives: P(`- Restaurer la capacité productive de terres agricoles et pastorales dégradées.
- Accroître le couvert végétal et la séquestration du carbone.
- Améliorer les revenus des communautés participantes.`),
    activities: P(`- Réalisation de demi-lunes, cordons pierreux et banquettes.
- Régénération naturelle assistée dans les champs.
- Ensemencement d'espèces herbacées et plantation d'arbres utiles.
- Formation des comités locaux de gestion.`),
    results: P(`- Superficies restaurées : à renseigner.
- Nombre de ménages bénéficiaires : à renseigner.
- Taux de survie des plantations : à renseigner.`),
    partners: P(`Partenaires techniques et financiers à préciser. Collectivités territoriales et organisations communautaires de base.`),
  },
  {
    slug: "reboisement-et-protection-des-forets",
    title: "Reboisement et protection des forêts",
    theme: "reboisement",
    status: "en-cours",
    image: "/images/plantation.webp",
    summary: "Reconstituer le couvert forestier par la production de plants, les campagnes de plantation et la gestion communautaire des forêts.",
    zone: "Zones soudanienne et sahélienne\nCeintures vertes urbaines",
    period: "Calendrier à renseigner",
    context: P(`La demande en bois-énergie et l'extension des cultures exercent une pression constante sur les forêts. Le reboisement et la protection des peuplements existants sont nécessaires pour préserver les services rendus par les forêts.`),
    objectives: P(`- Accroître la production de plants de qualité en pépinière.
- Augmenter les superficies reboisées et assurer le suivi des plantations.
- Promouvoir la gestion communautaire des massifs forestiers.`),
    activities: P(`- Appui aux pépinières publiques, communautaires et privées.
- Organisation de campagnes de plantation avec les écoles et les associations.
- Délimitation et aménagement de forêts communautaires.
- Diffusion de foyers améliorés pour réduire la consommation de bois.`),
    results: P(`- Plants produits et mis en terre : à renseigner.
- Forêts communautaires créées : à renseigner.`),
    partners: P(`Services déconcentrés du ministère, communes, établissements scolaires, organisations de la société civile. Partenaires financiers à préciser.`),
  },
  {
    slug: "preservation-ecosystemes-bassin-lac-tchad",
    title: "Préservation des écosystèmes du bassin du lac Tchad",
    theme: "lac-tchad",
    status: "en-preparation",
    image: "/images/plan-eau.webp",
    summary: "Protéger les zones humides du bassin, lutter contre l'ensablement et renforcer les moyens d'existence des communautés riveraines.",
    zone: "Province du Lac\nBassins du Chari et du Logone",
    period: "Calendrier à renseigner",
    context: P(`Le lac Tchad et son bassin subissent les effets combinés de la variabilité climatique, de la pression sur les ressources et de l'ensablement. La préservation de cet écosystème partagé nécessite une action nationale coordonnée avec les pays riverains.`),
    objectives: P(`- Améliorer la connaissance de l'état des ressources en eau et des écosystèmes.
- Protéger et restaurer les zones humides prioritaires.
- Renforcer la résilience des populations riveraines.`),
    activities: P(`- Suivi hydrologique et écologique.
- Lutte contre l'ensablement et fixation des berges.
- Contrôle des plantes aquatiques envahissantes.
- Appui aux activités génératrices de revenus.`),
    results: P(`Indicateurs de résultats à définir lors de la formulation du projet.`),
    partners: P(`Commission du bassin du lac Tchad, partenaires techniques et financiers à préciser.`),
  },
  {
    slug: "developpement-de-la-peche-artisanale",
    title: "Développement de la pêche artisanale",
    theme: "peche-artisanale",
    status: "en-cours",
    image: "/images/poissons.webp",
    summary: "Améliorer les conditions de travail des pêcheurs et des transformatrices, réduire les pertes après capture et renforcer la cogestion.",
    zone: "Lac Tchad, Chari, Logone\nLacs Fitri et Iro",
    period: "Calendrier à renseigner",
    context: P(`La pêche artisanale fait vivre de nombreuses familles, mais souffre de pertes importantes après capture et d'un manque d'infrastructures. L'organisation des acteurs et la gestion concertée des ressources sont des leviers d'amélioration.`),
    objectives: P(`- Réduire les pertes après capture.
- Améliorer la qualité sanitaire des produits.
- Structurer les organisations de pêcheurs et de transformatrices.`),
    activities: P(`- Construction de fumoirs améliorés et d'aires de séchage.
- Aménagement de sites de débarquement.
- Formation à l'hygiène et à la qualité.
- Mise en place de comités de cogestion.`),
    results: P(`- Fumoirs installés : à renseigner.
- Organisations structurées : à renseigner.`),
    partners: P(`Organisations professionnelles de la pêche, partenaires techniques et financiers à préciser.`),
  },
  {
    slug: "promotion-de-l-aquaculture",
    title: "Promotion de l'aquaculture",
    theme: "aquaculture",
    status: "en-preparation",
    image: "/images/eau-mains.webp",
    summary: "Développer la pisciculture familiale et commerciale grâce à l'appui à la production d'alevins, à la formation et à l'aliment local.",
    zone: "Provinces du sud\nZones périurbaines",
    period: "Calendrier à renseigner",
    context: P(`La production de la pêche de capture ne suffit pas à couvrir la demande croissante. L'aquaculture constitue une voie complémentaire pour accroître l'offre en poisson et diversifier les revenus ruraux.`),
    objectives: P(`- Accroître la disponibilité en alevins de qualité.
- Former des pisciculteurs et des alevineurs.
- Promouvoir des aliments piscicoles à base de produits locaux.`),
    activities: P(`- Réhabilitation de stations piscicoles.
- Installation d'étangs de démonstration.
- Sessions de formation pratique.
- Appui à l'accès au crédit.`),
    results: P(`Indicateurs de résultats à définir lors de la formulation du projet.`),
    partners: P(`Partenaires techniques et financiers à préciser, organisations de producteurs.`),
  },
  {
    slug: "adaptation-aux-changements-climatiques",
    title: "Adaptation aux changements climatiques des communautés rurales",
    theme: "climat",
    status: "en-cours",
    image: "/images/dunes.webp",
    summary: "Renforcer la résilience des ménages agricoles et pastoraux face aux sécheresses et aux inondations.",
    zone: "Zones sahélienne et soudanienne\nSites à préciser",
    period: "Calendrier à renseigner",
    context: P(`L'irrégularité croissante des pluies affecte la production agricole et pastorale. L'adaptation passe par des pratiques résilientes, l'accès à l'information climatique et la diversification des revenus.`),
    objectives: P(`- Diffuser des pratiques agricoles et pastorales adaptées.
- Améliorer l'accès à l'information climatique.
- Réduire la vulnérabilité aux inondations.`),
    activities: P(`- Champs-écoles paysans.
- Aménagement de points d'eau pastoraux.
- Dispositifs communautaires d'alerte précoce.
- Ouvrages de protection contre les crues.`),
    results: P(`- Ménages bénéficiaires : à renseigner.
- Communautés dotées d'un plan d'adaptation : à renseigner.`),
    partners: P(`Services techniques de l'État, collectivités, partenaires techniques et financiers à préciser.`),
  },
  {
    slug: "gestion-durable-des-ressources-naturelles",
    title: "Gestion durable des ressources naturelles",
    theme: "ressources-naturelles",
    status: "acheve",
    image: "/images/acacia-brume.webp",
    summary: "Mettre en place des conventions locales de gestion des ressources partagées pour prévenir la dégradation et les conflits d'usage.",
    zone: "Terroirs agropastoraux\nSites à préciser",
    period: "Calendrier à renseigner",
    context: P(`Les ressources naturelles partagées entre agriculteurs, éleveurs et pêcheurs font l'objet de compétitions croissantes. Des règles de gestion négociées localement permettent de prévenir les conflits et d'assurer le renouvellement des ressources.`),
    objectives: P(`- Élaborer des conventions locales de gestion.
- Baliser les couloirs de transhumance.
- Renforcer les capacités des comités locaux.`),
    activities: P(`- Diagnostics participatifs des terroirs.
- Négociation et validation des conventions locales.
- Balisage des couloirs et aires de pâturage.
- Formation des comités de gestion.`),
    results: P(`- Conventions locales adoptées : à renseigner.
- Kilomètres de couloirs balisés : à renseigner.`),
    partners: P(`Autorités traditionnelles et administratives, organisations d'éleveurs et d'agriculteurs, partenaires à préciser.`),
  },
];

export const photos = [
  ["Savane arborée au crépuscule", "Paysage de savane sahélienne.", "missions-terrain", "/images/savane-acacia.webp"],
  ["Plantation de jeunes plants", "Mise en terre de plants issus de pépinière.", "reboisement", "/images/plantation.webp"],
  ["Éléphants en zone protégée", "La faune emblématique des aires protégées.", "faune", "/images/elephants.webp"],
  ["Pépinière forestière", "Production de plants pour les campagnes de reboisement.", "reboisement", "/images/pepiniere.webp"],
  ["Ressources halieutiques", "Le poisson, source essentielle de protéines.", "peche", "/images/poissons.webp"],
  ["Girafes dans la savane", "Préservation de la grande faune.", "faune", "/images/girafe.webp"],
  ["Réunion de travail", "Concertation avec les partenaires.", "activites-ministre", "/images/reunion.webp"],
  ["Plan d'eau", "Les eaux continentales, milieu de vie des pêcheurs.", "peche", "/images/plan-eau.webp"],
  ["Atelier de sensibilisation", "Échanges avec les acteurs locaux.", "sensibilisation", "/images/seminaire.webp"],
  ["Dunes sahariennes", "Les paysages du nord, exposés à l'avancée du désert.", "missions-terrain", "/images/dunes.webp"],
  ["Conférence institutionnelle", "Rencontre officielle.", "evenements", "/images/conference.webp"],
  ["Martin-pêcheur", "L'avifaune des zones humides.", "faune", "/images/martin-pecheur.webp"],
  ["Mains et jeune plant", "Sensibilisation à la protection de l'environnement.", "sensibilisation", "/images/mains-plant.webp"],
  ["Caravane dans le désert", "Mobilité et ressources dans le domaine saharien.", "missions-terrain", "/images/caravane.webp"],
  ["Signature d'un accord", "Partenariat institutionnel.", "activites-ministre", "/images/signature.webp"],
  ["Formations rocheuses", "Paysages des massifs sahariens.", "missions-terrain", "/images/massif-rocheux.webp"],
  ["Éléphant dans la savane", "Suivi de la faune sauvage.", "faune", "/images/elephant-savane.webp"],
  ["Eau et pisciculture", "L'eau, ressource de l'aquaculture.", "peche", "/images/eau-mains.webp"],
  ["Prise de parole officielle", "Intervention lors d'un événement.", "evenements", "/images/micro.webp"],
  ["Cultures en ligne", "Agriculture et gestion des sols.", "sensibilisation", "/images/cultures.webp"],
] as const;

export const videos = [
  ["Reportage : la gestion durable des pêcheries", "Emplacement réservé à une vidéo officielle.", "peche", "/images/plan-eau.webp"],
  ["Reportage : la campagne nationale de reboisement", "Emplacement réservé à une vidéo officielle.", "reboisement", "/images/plantation.webp"],
] as const;

/** Documents de démonstration (des PDF modèles sont générés par le seed). */
export const documents = [
  ["Loi portant principes généraux de la protection de l'environnement", "lois", "Modèle de fiche pour la loi-cadre relative à l'environnement. Le texte officiel doit être joint.", 420],
  ["Loi portant régime des forêts, de la faune et des ressources halieutiques", "lois", "Modèle de fiche pour le texte législatif relatif aux forêts, à la faune et à la pêche.", 380],
  ["Décret relatif à l'évaluation environnementale", "decrets-arretes", "Modèle de fiche pour le texte réglementaire encadrant les études d'impact.", 300],
  ["Arrêté fixant les engins et maillages de pêche autorisés", "decrets-arretes", "Modèle de fiche pour un arrêté d'application en matière de pêche.", 250],
  ["Rapport annuel d'activités", "rapports-activite", "Modèle de rapport présentant le bilan des activités du ministère.", 120],
  ["Rapport de suivi des projets", "rapports-activite", "Modèle de rapport semestriel de suivi des projets.", 160],
  ["Politique nationale de l'environnement", "politiques-nationales", "Modèle de fiche pour le document de politique nationale.", 200],
  ["Stratégie nationale de développement durable", "strategies-sectorielles", "Modèle de fiche pour la stratégie nationale.", 240],
  ["Stratégie et plan d'action nationaux pour la biodiversité", "strategies-sectorielles", "Modèle de fiche pour la stratégie relative à la biodiversité.", 280],
  ["Contribution déterminée au niveau national", "climat", "Modèle de fiche pour les engagements climatiques nationaux.", 320],
  ["Plan national d'adaptation aux changements climatiques", "climat", "Modèle de fiche pour le plan d'adaptation.", 340],
  ["Guide du pisciculteur", "peche-aquaculture", "Modèle de guide pratique destiné aux pisciculteurs.", 90],
  ["Politique nationale de la pêche et de l'aquaculture", "peche-aquaculture", "Modèle de fiche pour le document de politique sectorielle.", 210],
  ["Guide de procédure de l'évaluation environnementale", "publications", "Modèle de guide présentant les étapes de la procédure.", 60],
  ["Formulaire de demande de permis de pêche", "publications", "Modèle de formulaire administratif.", 30],
] as const;
