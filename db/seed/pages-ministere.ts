import type { SeedPage } from "./types";

/**
 * Rubriques « Le ministère », « Le ministre » et pages légales.
 * Les éléments institutionnels non vérifiés (organigramme, intitulés des
 * directions, organismes) sont présentés comme indicatifs et signalés.
 */
export const ministerePages: SeedPage[] = [
  {
    section: "ministere",
    slug: "index",
    title: "Le ministère",
    summary:
      "Garant de la politique nationale en matière d'environnement, de ressources halieutiques et de développement durable, le ministère conçoit, coordonne et met en œuvre l'action de l'État au service du patrimoine naturel tchadien.",
    image: "/images/poignee-main.webp",
    body: `Du désert du Borkou aux savanes du Mandoul, du massif de l'Ennedi aux rives du lac Tchad, la République du Tchad abrite une remarquable diversité de milieux naturels. Ces écosystèmes assurent la subsistance de la majorité de la population : agriculture, élevage pastoral, pêche, cueillette et exploitation des produits forestiers non ligneux.

Le Ministère de l'Environnement, de la Pêche et du Développement Durable est chargé de préserver ce capital naturel et d'en organiser une exploitation raisonnée. Son action s'inscrit dans les orientations du Gouvernement et dans les engagements internationaux souscrits par le Tchad, notamment au titre des conventions sur la diversité biologique, la lutte contre la désertification et les changements climatiques.

Cette rubrique présente l'institution : ses missions, son organisation, son cabinet, ses directions générales et les organismes placés sous sa tutelle.`,
    aside_title: "En bref",
    aside_body: `- Une administration centrale à N'Djamena
- Des services déconcentrés dans les provinces
- Des organismes spécialisés sous tutelle
- Des partenariats nationaux et internationaux`,
  },
  {
    section: "ministere",
    slug: "presentation-du-ministere",
    title: "Présentation du ministère",
    summary:
      "Une institution au carrefour de trois responsabilités complémentaires : protéger l'environnement, développer durablement la pêche et l'aquaculture, et orienter le pays vers un modèle de développement sobre en ressources.",
    image: "/images/savane-crepuscule.webp",
    body: `## Une vocation transversale

L'environnement ne relève pas d'un seul secteur. La qualité des sols conditionne les rendements agricoles, la couverture forestière influence le régime des pluies et la disponibilité en bois-énergie, l'état des plans d'eau détermine les revenus des pêcheurs. Le ministère exerce donc une mission à la fois sectorielle et transversale : il gère directement les forêts, la faune et les pêcheries, et veille à ce que les autres politiques publiques intègrent la dimension environnementale.

## Trois piliers d'action

### Environnement
Gestion des forêts et des aires protégées, conservation de la faune et de la flore, lutte contre la désertification, prévention des pollutions et des nuisances, évaluation environnementale des projets et adaptation aux changements climatiques.

### Pêche et aquaculture
Organisation et contrôle de la pêche continentale sur le lac Tchad, les fleuves Chari et Logone et les lacs intérieurs, promotion de la pisciculture, amélioration de la transformation et de la commercialisation des produits halieutiques.

### Développement durable
Élaboration et suivi de la stratégie nationale de développement durable, promotion de l'économie verte, éducation environnementale et suivi des Objectifs de développement durable relevant du ministère.

## Une action ancrée dans les territoires

L'administration centrale définit les orientations et assure la coordination. Les services provinciaux et départementaux appliquent la réglementation, accompagnent les communautés et assurent la surveillance des ressources. Les agents techniques des eaux et forêts et de la pêche constituent le premier maillon de l'action publique sur le terrain.

!!! Les éléments historiques et organiques du ministère (textes de création, décret portant organisation) seront complétés à partir des références officielles.`,
  },
  {
    section: "ministere",
    slug: "missions-et-attributions",
    title: "Missions et attributions",
    summary:
      "Le ministère est chargé de la conception, de la mise en œuvre et du suivi de la politique du Gouvernement en matière d'environnement, de pêche, d'aquaculture et de développement durable.",
    image: "/images/racines.webp",
    body: `Les attributions détaillées du ministère sont fixées par les textes réglementaires en vigueur. Les missions présentées ci-dessous en donnent une lecture synthétique, destinée à faciliter la compréhension du public.

## Élaborer et conduire les politiques publiques

- Concevoir les politiques, stratégies et plans d'action nationaux relatifs à l'environnement, aux ressources forestières, fauniques et halieutiques.
- Préparer les projets de textes législatifs et réglementaires dans ses domaines de compétence et veiller à leur application.
- Intégrer les enjeux environnementaux dans la planification nationale et les politiques sectorielles.

## Protéger les ressources naturelles

- Assurer la gestion durable des forêts naturelles et des plantations, ainsi que la conservation des sols.
- Créer, aménager et gérer les aires protégées en associant les communautés riveraines.
- Lutter contre le braconnage, le commerce illicite des espèces sauvages et l'exploitation frauduleuse du bois.
- Coordonner les programmes de lutte contre la désertification et de restauration des terres dégradées.

## Développer la pêche et l'aquaculture

- Organiser l'exploitation des pêcheries continentales selon des règles garantissant le renouvellement des stocks.
- Délivrer les autorisations et contrôler le respect de la réglementation des pêches.
- Encourager la pisciculture et l'amélioration des techniques de transformation et de conservation du poisson.

## Prévenir les pollutions et évaluer les projets

- Encadrer les procédures d'évaluation environnementale et sociale des projets, programmes et politiques.
- Prévenir et contrôler les pollutions de l'air, des eaux et des sols, ainsi que la gestion des déchets.

## Représenter le Tchad et mobiliser les partenaires

- Suivre la mise en œuvre des conventions internationales sur l'environnement auxquelles le Tchad est partie.
- Participer aux instances régionales, notamment celles consacrées au bassin du lac Tchad et à la Grande Muraille Verte.
- Mobiliser les financements, en particulier les mécanismes dédiés au climat et à la biodiversité.

## Informer, sensibiliser, former

- Développer l'éducation environnementale et la sensibilisation du public.
- Renforcer les capacités des agents et des acteurs locaux.`,
    aside_title: "Référence officielle",
    aside_body: "Le décret fixant les attributions du ministère sera publié dans l'espace [Documentation](/documentation?groupe=reglementaire) dès sa mise en ligne.",
  },
  {
    section: "ministere",
    slug: "organisation-administrative",
    title: "Organisation administrative",
    summary:
      "L'organisation du ministère repose sur un cabinet, un secrétariat général, une inspection, des directions générales techniques, des services déconcentrés et des organismes sous tutelle.",
    image: "/images/reunion.webp",
    is_demo: true,
    body: `!!! Organigramme indicatif. La structure présentée ci-dessous illustre l'organisation type d'un département ministériel. Elle doit être validée et complétée conformément au décret portant organisation du ministère.

## Le niveau politique

Le **Cabinet du ministre** assiste le ministre dans la conduite de l'action gouvernementale, la coordination politique, les relations institutionnelles et la communication.

## Le niveau de coordination administrative

Le **Secrétariat général** assure la continuité de l'administration. Il coordonne les directions, prépare les dossiers soumis à l'arbitrage du ministre, veille à la cohérence de la programmation et au suivi des projets.

L'**Inspection générale** contrôle le fonctionnement des services, la bonne application de la réglementation et la gestion des ressources publiques.

## Le niveau technique

Les **directions générales** mettent en œuvre les politiques sectorielles : environnement et ressources forestières, pêche et aquaculture, développement durable, ainsi que les fonctions d'appui (ressources humaines, affaires financières, études et planification). Leur présentation détaillée figure dans la page [Directions générales](/ministere/directions-generales).

## Le niveau territorial

Les **délégations provinciales** représentent le ministère dans chaque province. Elles s'appuient sur des services départementaux et des postes forestiers et de pêche, au plus près des ressources et des usagers.

## Les organismes rattachés

Des établissements et structures spécialisés interviennent sous la tutelle du ministère. Voir la page [Organismes sous tutelle](/ministere/organismes-sous-tutelle).`,
  },
  {
    section: "ministere",
    slug: "cabinet-du-ministre",
    title: "Cabinet du ministre",
    summary:
      "Le cabinet assiste le ministre dans la conduite de son action, la préparation des décisions, les relations avec les institutions et la communication du ministère.",
    image: "/images/signature.webp",
    is_demo: true,
    body: `## Rôle du cabinet

Placé sous l'autorité directe du ministre, le cabinet est l'organe de conseil, de coordination politique et de suivi. Il prépare les dossiers du ministre, suit les décisions et assure l'interface avec la Présidence de la République, la Primature, l'Assemblée nationale, les autres départements ministériels et les partenaires techniques et financiers.

## Composition

!!! Les noms et fonctions des membres du cabinet seront renseignés depuis l'espace d'administration. Aucune nomination n'est indiquée sur cette page de démonstration.

La composition type d'un cabinet ministériel comprend notamment :

- un directeur ou une directrice de cabinet ;
- des conseillers techniques chargés des dossiers environnement, pêche et développement durable ;
- un conseiller juridique ;
- un chargé de mission pour la communication et les relations avec la presse ;
- un secrétariat particulier et un service du protocole.

## Contacter le cabinet

Les demandes d'audience et courriers officiels sont adressés au secrétariat particulier du ministre. Les demandes émanant de la presse sont traitées par le service de la communication via le [formulaire de contact](/contact#formulaire).`,
  },
  {
    section: "ministere",
    slug: "directions-generales",
    title: "Directions générales",
    summary:
      "Les directions générales assurent la mise en œuvre technique des politiques du ministère, chacune dans son domaine de compétence.",
    image: "/images/seminaire.webp",
    is_demo: true,
    body: `!!! Intitulés indicatifs. Les dénominations exactes, les attributions et les responsables des directions seront publiés conformément au décret d'organisation en vigueur.

## Environnement et ressources forestières

Gestion des forêts, reboisement, conservation des sols, lutte contre la désertification, protection de la faune et gestion des aires protégées, contrôle de l'exploitation et de la circulation des produits forestiers et fauniques.

## Pêche et aquaculture

Aménagement des pêcheries, délivrance et contrôle des autorisations de pêche, suivi statistique des captures, appui aux organisations de pêcheurs, promotion de la pisciculture et amélioration de la filière de transformation.

## Évaluation environnementale et lutte contre les pollutions

Instruction des études et notices d'impact environnemental et social, suivi des plans de gestion environnementale, prévention des pollutions industrielles et urbaines, gestion des produits chimiques et des déchets.

## Développement durable et changements climatiques

Pilotage de la stratégie nationale de développement durable, coordination des actions d'atténuation et d'adaptation, suivi des engagements climatiques nationaux, promotion de l'économie verte et éducation environnementale.

## Fonctions d'appui

- **Études, planification et suivi** : programmation, statistiques sectorielles, suivi-évaluation des projets.
- **Ressources humaines et formation** : gestion des carrières, renforcement des capacités des agents.
- **Affaires administratives et financières** : préparation et exécution du budget, marchés publics, patrimoine.
- **Affaires juridiques et contentieux** : élaboration des textes, suivi des procédures et des infractions.`,
  },
  {
    section: "ministere",
    slug: "organismes-sous-tutelle",
    title: "Organismes sous tutelle",
    summary:
      "Des établissements spécialisés complètent l'action de l'administration centrale dans la conservation, la recherche appliquée, la formation et le financement de l'environnement.",
    image: "/images/elephant-savane.webp",
    is_demo: true,
    body: `!!! Liste à compléter. Les organismes effectivement placés sous la tutelle du ministère, leurs textes constitutifs et leurs coordonnées doivent être renseignés à partir des informations officielles.

## Rôle de la tutelle

La tutelle permet au ministère d'orienter et de contrôler l'action d'organismes dotés d'une autonomie administrative ou financière. Le ministère approuve leurs programmes, suit leurs résultats et veille à la cohérence de leur action avec la politique nationale.

## Domaines couverts

Les organismes rattachés au ministère interviennent typiquement dans les domaines suivants :

- **Gestion des aires protégées** : administration de parcs nationaux et réserves, souvent en partenariat avec des organisations de conservation.
- **Mise en œuvre de la Grande Muraille Verte** : coordination nationale de l'initiative panafricaine de restauration des terres au Sahel.
- **Financement environnemental** : mobilisation et gestion de ressources dédiées à la protection de l'environnement.
- **Recherche et formation** : appui scientifique à la gestion des ressources halieutiques, forestières et fauniques ; formation des techniciens.

## Fiches des organismes

Chaque organisme disposera d'une fiche présentant ses missions, sa gouvernance, ses programmes et ses coordonnées. Ces fiches peuvent être créées depuis l'espace d'administration, rubrique Pages.`,
  },
  {
    section: "ministre",
    slug: "index",
    title: "Le ministre",
    summary:
      "Membre du Gouvernement, le ministre conduit la politique nationale en matière d'environnement, de pêche et de développement durable, et représente le Tchad dans les enceintes régionales et internationales.",
    image: "/images/micro.webp",
    body: `Le ministre de l'Environnement, de la Pêche et du Développement Durable est nommé par décret. Il met en œuvre, sous l'autorité du Chef du Gouvernement, la politique définie par le Président de la République dans ses domaines de compétence.

Cette rubrique rassemble les informations relatives au ministre : sa biographie, son message aux citoyens et aux partenaires, son agenda public ainsi que ses discours et interventions officielles.

!!! Les contenus de cette rubrique (identité, portrait, biographie, message) sont administrables et doivent être renseignés par le cabinet. Aucune information personnelle n'a été inventée.`,
  },
  {
    section: "mentions-legales",
    slug: "index",
    title: "Mentions légales",
    summary: "Informations relatives à l'éditeur, à l'hébergement et à la propriété intellectuelle du portail.",
    body: `## Éditeur du site

Le présent portail est édité par le Ministère de l'Environnement, de la Pêche et du Développement Durable de la République du Tchad.

- **Directeur de la publication** : à renseigner (autorité désignée par le ministère)
- **Responsable éditorial** : service de la communication du ministère
- **Adresse** : voir la page [Contact](/contact)

## Hébergement

Les informations relatives à l'hébergeur du site (raison sociale, adresse, contact) seront précisées lors de la mise en production.

## Propriété intellectuelle

Les contenus publiés sur ce portail (textes, photographies, documents) sont, sauf mention contraire, la propriété du ministère. Les textes officiels (lois, décrets, arrêtés) sont librement réutilisables. Toute autre reproduction doit mentionner la source et ne pas altérer le sens des contenus.

Les photographies d'illustration actuellement utilisées proviennent de la banque d'images libre de droits Unsplash et seront remplacées par les photographies du ministère.

## Responsabilité

Le ministère s'efforce de diffuser des informations exactes et à jour. Les documents téléchargeables à caractère réglementaire n'ont de valeur juridique que dans leur version publiée au Journal officiel de la République du Tchad.

## Liens externes

Les liens vers des sites tiers sont fournis à titre d'information. Le ministère ne saurait être tenu responsable de leur contenu.`,
  },
  {
    section: "confidentialite",
    slug: "index",
    title: "Politique de confidentialité",
    summary: "Comment le ministère collecte, utilise et protège les données personnelles transmises via le portail.",
    body: `## Données collectées

Le portail ne collecte des données personnelles que lorsque vous les transmettez volontairement, notamment via le formulaire de contact : nom, adresse électronique, numéro de téléphone facultatif, objet et contenu de votre message.

Pour des raisons de sécurité, l'adresse IP de connexion est enregistrée lors de l'envoi d'un message afin de prévenir les abus.

## Finalités

Les données sont utilisées exclusivement pour :

- traiter votre demande et vous répondre ;
- orienter votre demande vers le service compétent ;
- produire des statistiques anonymes sur la nature des demandes reçues.

Elles ne sont ni vendues, ni cédées à des tiers, ni utilisées à des fins commerciales.

## Durée de conservation

Les messages sont conservés pendant la durée nécessaire à leur traitement, puis archivés ou supprimés conformément aux règles applicables aux archives publiques.

## Sécurité

Les données sont stockées sur des serveurs sécurisés. L'accès est réservé aux agents habilités du ministère, authentifiés individuellement.

## Cookies

Le portail n'utilise aucun cookie publicitaire ni outil de traçage tiers. Un cookie technique de session est utilisé uniquement dans l'espace d'administration réservé aux agents.

## Vos droits

Vous pouvez demander l'accès, la rectification ou la suppression des données vous concernant en écrivant au ministère via le [formulaire de contact](/contact#formulaire).`,
  },
  {
    section: "conditions-utilisation",
    slug: "index",
    title: "Conditions d'utilisation",
    summary: "Règles d'accès et d'usage du portail institutionnel du ministère.",
    body: `## Objet

Les présentes conditions encadrent l'utilisation du portail du Ministère de l'Environnement, de la Pêche et du Développement Durable. En naviguant sur le site, vous acceptez de les respecter.

## Accès au service

Le portail est accessible gratuitement à toute personne disposant d'un accès à internet. Le ministère peut en suspendre l'accès pour des raisons de maintenance ou de sécurité, sans préavis.

## Usage des contenus

Les informations publiées sont fournies à titre d'information du public. Leur réutilisation est autorisée sous réserve de mentionner la source et la date de consultation, et de ne pas en dénaturer le sens.

## Formulaire de contact

Le formulaire de contact est destiné aux échanges avec les services du ministère. Sont proscrits : les messages à caractère injurieux, diffamatoire, publicitaire ou contraire à l'ordre public. Le ministère se réserve le droit de ne pas donner suite à ces messages.

## Sécurité

Toute tentative d'intrusion, d'altération ou de perturbation du fonctionnement du portail est interdite et peut faire l'objet de poursuites.

## Modification des conditions

Le ministère peut modifier les présentes conditions à tout moment. La version en ligne fait foi.`,
  },
  {
    section: "accessibilite",
    slug: "index",
    title: "Accessibilité",
    summary: "Le portail est conçu pour être utilisable par tous, y compris les personnes en situation de handicap.",
    body: `## Engagement

Le ministère s'engage à rendre son portail accessible conformément aux règles internationales WCAG 2.1, niveau AA.

## Mesures mises en œuvre

- Navigation complète au clavier et lien d'évitement vers le contenu principal.
- Structure sémantique des pages (titres hiérarchisés, repères de navigation).
- Contrastes de couleurs conformes et focus visible sur tous les éléments interactifs.
- Textes alternatifs sur les images porteuses d'information.
- Formulaires dotés d'étiquettes explicites et de messages d'erreur associés aux champs.
- Respect de la préférence système de réduction des animations.
- Mise en page adaptée aux écrans de toutes tailles et au zoom jusqu'à 200 %.

## Signaler un problème

Si vous rencontrez une difficulté pour accéder à un contenu ou à un service, signalez-le via le [formulaire de contact](/contact#formulaire) en précisant la page concernée. Une alternative accessible vous sera proposée.`,
  },
];
