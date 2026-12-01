import { routes } from "@/lib/routes";

/**
 * Contenu des landings de vente (L1 WordPress, L2 Shopify, L3 sur mesure).
 *
 * Les prix sont des prix de départ, hors taxes, arrêtés au 1er décembre 2026.
 * Ils ont été calés sur les fourchettes de marché 2026 (France Num / Afnic,
 * baromètre La Fabrique du Net du 26/11, étude Les Créavores sur 255
 * prestataires, Shopify France) puis positionnés sous la médiane agence, pour
 * rester cohérents avec les deux prix déjà publics du studio : 2 000 € pour un
 * site statique et 2 750 € pour une vitrine WordPress.
 *
 * Règle de tenue : un prix ne change pas ici sans changer aussi le guide
 * `/guides/prix-site-internet`, qui publie la même grille, et sans redater
 * l'entrée dans `lib/content/freshness.ts`.
 */

export type LandingTier = {
  /** Nom commercial de la formule. */
  name: string;
  /** Prix de départ affiché, hors taxes. */
  price: string;
  /** Valeur numérique, pour les données structurées. */
  priceValue: number;
  /** Délai indicatif, en semaines. */
  delay: string;
  /** À qui la formule s'adresse. */
  forWho: string;
  /** Ce qui est compris. */
  included: readonly string[];
  /** Ce qui n'est pas compris, quand la précision évite une déception. */
  notIncluded?: readonly string[];
  /** Formule mise en avant visuellement. */
  featured?: boolean;
};

export type LandingData = {
  path: string;
  meta: { title: string; description: string };
  kicker: string;
  h1: string;
  lead: string;
  aeo: { question: string; answer: string };
  grid: {
    id: string;
    title: string;
    intro: string;
    tiers: readonly LandingTier[];
    note: string;
  };
  sections: readonly {
    id: string;
    title: string;
    paragraphs: readonly string[];
    list?: readonly { title: string; text: string }[];
  }[];
  faq: readonly { question: string; answer: string }[];
  cta: {
    subject: string;
    title: string;
    text: string;
    label: string;
    projet: "logo" | "identite" | "site";
  };
  related: readonly { href: string; label: string; text: string }[];
  service: { name: string; serviceType: string; description: string };
};

export const landingWordpress: LandingData = {
  path: routes.landingWordpress,
  meta: {
    title: "Création de site WordPress : prix et formules 2026",
    description:
      "Prix de création d'un site WordPress en 2026 : trois formules à partir de 2 750 € HT, ce qui est inclus, les délais, et ce qui fait varier la facture.",
  },
  kicker: "Prestation · Site WordPress",
  h1: "Création de site WordPress, prix affichés et périmètre écrit",
  lead:
    "Un site WordPress n'a pas un prix, il a un périmètre. Voici les trois formules du studio, ce qu'elles comprennent réellement, ce qu'elles ne comprennent pas, et les délais constatés. Les prix sont des prix de départ, hors taxes, en décembre 2026.",
  aeo: {
    question: "Combien coûte la création d'un site WordPress ?",
    answer:
      "Comptez 2 750 € HT pour une vitrine WordPress de 5 à 8 pages avec un design adapté à votre marque, 4 500 € HT pour une vitrine étendue de 10 à 15 pages avec blog et deux langues, et 7 500 € HT pour une boutique WooCommerce jusqu'à 100 produits. Ce sont des prix de départ : le devis les précise selon le nombre de gabarits à concevoir, la reprise de contenus existants et les fonctionnalités demandées. Le nom de domaine, l'hébergement et la maintenance restent des coûts récurrents, pris à votre nom.",
  },
  grid: {
    id: "formules",
    title: "Les trois formules",
    intro:
      "Chaque formule couvre un périmètre précis. Ce qui n'y figure pas n'est pas oublié, c'est simplement chiffré à part, après validation.",
    tiers: [
      {
        name: "Vitrine essentielle",
        price: "2 750 €",
        priceValue: 2750,
        delay: "2 à 3 semaines",
        forWho:
          "Indépendant, artisan, jeune entreprise qui a besoin d'un site crédible et autonome.",
        included: [
          "Design adapté à votre identité, pas un thème laissé tel quel",
          "5 à 8 pages, avec une arborescence pensée pour vos clients",
          "Formulaire de contact et page de remerciement",
          "Bases techniques du référencement : titres, balises, plan du site, données structurées",
          "Version mobile recettée, pas seulement « responsive » sur le papier",
          "Formation d'une heure pour publier vos textes et vos images",
        ],
        notIncluded: [
          "Rédaction des textes et achat des photos",
          "Licence d'un thème premium éventuel, facturée à votre nom",
        ],
      },
      {
        name: "Vitrine étendue",
        price: "4 500 €",
        priceValue: 4500,
        delay: "3 à 4 semaines",
        forWho:
          "Entreprise avec plusieurs offres, un blog et parfois une version bilingue.",
        included: [
          "10 à 15 pages et un blog avec ses gabarits",
          "Gabarits réutilisables pour que vous puissiez créer de nouvelles pages seul",
          "Deux langues, avec la structure technique qui va avec",
          "Optimisation des images et de la vitesse de chargement",
          "Redirections si le site remplace un site existant",
          "Formation d'une heure et document de prise en main",
        ],
        featured: true,
      },
      {
        name: "Boutique WooCommerce",
        price: "7 500 €",
        priceValue: 7500,
        delay: "5 à 7 semaines",
        forWho:
          "Commerce qui vend en ligne et veut garder la main sur son catalogue.",
        included: [
          "Catalogue jusqu'à 100 produits, gabarits de fiche réutilisables",
          "Connexion du paiement, des livraisons et de la TVA",
          "Comptes clients, suivi de commande, e-mails transactionnels",
          "Sauvegardes automatiques et mise à jour accompagnée",
          "Formation à la gestion des commandes et des stocks",
        ],
        notIncluded: [
          "Saisie des 100 produits, chiffrée au forfait selon la taille du catalogue",
          "Extensions payantes (paiement, transporteur), facturées à votre nom",
        ],
      },
    ],
    note:
      "Prix de départ hors taxes. Les coûts récurrents (domaine, hébergement, licences, maintenance) ne sont pas inclus : ils sont pris à votre nom, et vous les gardez. Les textes et les photos sont fournis par vous, sauf mention contraire au devis.",
  },
  sections: [
    {
      id: "pourquoi",
      title: "Pourquoi WordPress plutôt qu'un site statique ou une boutique Shopify",
      paragraphs: [
        "WordPress répond à un besoin précis : modifier ses contenus soi-même, sans passer par un développeur à chaque changement de texte. C'est ce qui justifie son coût face à un site statique, plus rapide et plus sûr, mais figé dans le marbre : sur le site du studio, un site statique sur mesure démarre à 2 000 €, une vitrine WordPress à 2 750 €. L'écart correspond au back office, à la formation et aux mises à jour à suivre.",
        "Face à Shopify, la logique est différente. Shopify est une plateforme fermée, facturée à l'abonnement, excellente pour vendre vite avec peu de moyens techniques. WooCommerce, c'est WordPress avec un catalogue : vous hébergez, vous choisissez vos extensions, vous ne payez pas de commission sur le chiffre d'affaires. C'est plus lourd à maintenir, c'est aussi plus libre. Si votre priorité est d'ouvrir une boutique en deux semaines, Shopify est le bon choix, et le studio propose une formule dédiée à partir de 2 400 €.",
        "En résumé : un site statique pour une vitrine qui bouge peu, WordPress pour une entreprise qui publie et veut son autonomie, Shopify pour vendre sans se soucier de la technique. Un site WordPress mal cadré coûte plus cher qu'un site statique bien fait, et l'inverse est vrai aussi. C'est le périmètre qui décide, pas la technologie.",
      ],
    },
    {
      id: "variation",
      title: "Ce qui fait varier le prix",
      paragraphs: [
        "Le nombre de pages compte moins que le nombre de gabarits à concevoir. Un site de quinze pages qui réutilise trois modèles coûte moins qu'un site de huit pages qui en demande huit différents. C'est la première question posée au devis, et celle qui explique le plus d'écarts entre deux propositions.",
      ],
      list: [
        {
          title: "Les contenus",
          text: "Si les textes et les images sont prêts, le projet file. S'ils doivent être écrits, relus et illustrés, comptez une à deux semaines de plus et un budget de rédaction séparé.",
        },
        {
          title: "La reprise de l'existant",
          text: "Migrer un site sans perdre le référencement demande des redirections, un plan d'URL et un contrôle des pages qui génèrent du trafic. C'est un travail invisible, mais il se chiffre.",
        },
        {
          title: "Les fonctionnalités",
          text: "Réservation, espace client, catalogue filtrable, connexion à un logiciel de facturation : chacune ajoute du développement et des tests. Elles sont listées et validées avant de commencer.",
        },
        {
          title: "Les langues",
          text: "Une deuxième langue, ce n'est pas de la traduction seule : c'est une structure, des menus, des balises et parfois un contenu à adapter, pas à traduire mot à mot.",
        },
        {
          title: "Les allers-retours",
          text: "Deux séries de retours sur les maquettes sont comprises. Au-delà, chaque série supplémentaire rallonge le délai et se facture à la journée.",
        },
      ],
    },
    {
      id: "compris",
      title: "Ce qui n'est pas compris, et pourquoi c'est écrit",
      paragraphs: [
        "Un devis qui ne dit pas ce qu'il exclut prépare une mauvaise surprise. Trois postes sont systématiquement hors périmètre : la rédaction des textes, l'achat des images, et les coûts récurrents. Ce n'est pas une façon de gonfler la note après coup, c'est la seule manière de comparer deux propositions sérieusement.",
        "Les textes, d'abord. Un site livré avec des textes provisoires reste un site provisoire. Le studio peut les écrire, mais c'est une prestation à part, chiffrée à la journée, et elle change le délai.",
        "Les images ensuite. Une banque d'images coûte de quelques dizaines à quelques centaines d'euros par visuel. Une séance photo professionnelle, c'est un autre budget. Les deux se prévoient avant de commencer, pas au moment de l'intégration.",
        "Enfin les coûts récurrents. Le nom de domaine, l'hébergement, les licences d'extensions et la maintenance ne sont jamais inclus dans un prix de création, chez personne. Ils tournent autour de 5 à 30 € par mois pour un hébergement correct, puis 30 à 70 € par mois de maintenance selon le niveau de suivi. Ils doivent être pris à votre nom : un site dont vous ne détenez pas les accès n'est pas votre site.",
      ],
    },
    {
      id: "deroule",
      title: "Comment se déroule un projet",
      paragraphs: [
        "Le projet commence par un cadrage écrit : objectifs, arborescence, gabarits, fonctionnalités, ce qui est compris et ce qui ne l'est pas. Tant que ce document n'est pas validé, rien n'est facturé. C'est aussi à ce moment que le délai se décide vraiment.",
        "Vient ensuite le design, avec deux séries de retours comprises, puis l'intégration sur WordPress et la recette : mobile, formulaires, vitesse, référencement technique, sauvegardes. La mise en ligne se fait quand la recette est passée, pas avant.",
        "Le dernier rendez-vous, souvent le plus utile, c'est la formation. Une heure suffit pour publier un article, remplacer une image, créer une page à partir d'un gabarit. Un site que vous ne savez pas faire vivre finit par ne plus vivre du tout.",
      ],
    },
  ],
  faq: [
    {
      question: "Pourquoi 2 750 € et pas 1 500 € comme d'autres prestataires ?",
      answer:
        "Parce que le travail n'est pas le même. À 1 500 €, on installe un thème acheté et on remplit des pages. À 2 750 €, il y a une arborescence pensée, un design adapté à votre marque, une intégration propre, une recette sur mobile et une formation. Le premier site se refait souvent au bout de deux ans, le second vit plus longtemps.",
    },
    {
      question: "Puis-je modifier mon site moi-même après la livraison ?",
      answer:
        "Oui, c'est l'intérêt de WordPress. La formation d'une heure couvre la publication d'un article, le remplacement d'une image et la création d'une page à partir d'un gabarit. Le back office reste accessible avec votre propre compte administrateur, pas le mien.",
    },
    {
      question: "L'hébergement et le nom de domaine sont-ils inclus ?",
      answer:
        "Non. Ils sont pris à votre nom, ce qui vous laisse libre de changer de prestataire sans perdre votre site. Comptez 5 à 50 € par an pour le domaine et 5 à 30 € par mois pour un hébergement correct. Le studio peut vous accompagner sur le choix et la configuration.",
    },
    {
      question: "Combien de temps faut-il prévoir ?",
      answer:
        "Deux à trois semaines pour la formule essentielle, trois à quatre pour la vitrine étendue, cinq à sept pour une boutique. Le délai dépend surtout de la date de vos retours et de l'arrivée des contenus, pas du temps de développement seul.",
    },
    {
      question: "Le référencement est-il compris ?",
      answer:
        "Les bases techniques le sont : structure des titres, balises, plan du site, données structurées, vitesse, version mobile. Le travail éditorial, la recherche de mots-clés et le suivi de position sont une prestation séparée, qui se facture au mois.",
    },
    {
      question: "Que se passe-t-il si je veux changer de prestataire plus tard ?",
      answer:
        "Le code, le nom de domaine, l'hébergement et les accès sont à votre nom. Le devis l'écrit noir sur blanc. Vous repartez avec votre site et vos contenus, sans dépendre du studio pour continuer à exister.",
    },
  ],
  cta: {
    subject: "Landing · Site WordPress",
    title: "Un site WordPress au bon périmètre",
    text: "Dites-moi ce que le site doit accomplir, je vous réponds avec une formule, un délai et un devis écrit.",
    label: "Cadrer mon site WordPress",
    projet: "site",
  },
  related: [
    {
      href: routes.guidePrixSite,
      label: "Prix d'un site internet en 2026",
      text: "Les fourchettes du marché, poste par poste, pour situer votre budget.",
    },
    {
      href: routes.landingShopify,
      label: "Création de site Shopify",
      text: "Si vendre en ligne est l'objectif, du thème personnalisé au sur-mesure.",
    },
    {
      href: routes.services,
      label: "Les prestations du studio",
      text: "Le détail du périmètre écrit et le déroulé d'un projet.",
    },
    {
      href: "/services/site-ecommerce",
      label: "Site et e-commerce",
      text: "La fiche service, avec les exemples de projets livrés.",
    },
  ],
  service: {
    name: "Création de site WordPress",
    serviceType: "Création de site internet",
    description:
      "Conception et développement de sites vitrines et de boutiques WordPress : design adapté à votre identité, intégration, formation à la publication.",
  },
};

export const landingShopify: LandingData = {
  path: routes.landingShopify,
  meta: {
    title: "Création de site Shopify : prix et formules 2026",
    description:
      "Boutique Shopify en 2026 : thème existant personnalisé dès 2 400 € HT, ou design sur mesure à 6 500 €. Ce qui est inclus et les délais.",
  },
  kicker: "Prestation · Boutique Shopify",
  h1: "Création de boutique Shopify, du thème personnalisé au sur-mesure",
  lead:
    "Tous les projets Shopify ne demandent pas un design créé de zéro. Beaucoup de clients veulent une boutique clé en main, sur un thème existant, personnalisée à leur marque et livrée vite. Cette formule existe ici, et elle est affichée avec son prix.",
  aeo: {
    question: "Combien coûte la création d'une boutique Shopify ?",
    answer:
      "Comptez 2 400 € HT pour une boutique clé en main sur un thème Shopify existant, personnalisé à votre marque et livré en une à deux semaines, 3 500 € HT pour une personnalisation poussée avec rédaction des fiches produits, 6 500 € HT pour un design entièrement sur mesure, et à partir de 12 000 € HT pour du multilingue, du B2B ou des intégrations. S'y ajoute l'abonnement Shopify, à partir de 36 € par mois, et les applications éventuelles, pris à votre nom.",
  },
  grid: {
    id: "formules",
    title: "Les quatre formules",
    intro:
      "La différence entre la première formule et les suivantes n'est pas la qualité, c'est la quantité de design créé pour vous. Un thème personnalisé bien réglé peut suffire à une marque qui démarre.",
    tiers: [
      {
        name: "Clé en main",
        price: "2 400 €",
        priceValue: 2400,
        delay: "1 à 2 semaines",
        forWho:
          "Marque qui démarre, test de produit, boutique de moins de 30 références, besoin de vendre vite.",
        included: [
          "Thème Shopify existant, choisi pour votre activité et personnalisé à votre marque",
          "Couleurs, typographies, logo, bannière et sections de la page d'accueil",
          "Pages essentielles : accueil, collection, produit, panier, à propos, contact, mentions légales",
          "Connexion du paiement, des livraisons et des taxes",
          "Import de 20 produits avec titres, prix et descriptions réorganisés",
          "Une heure de prise en main pour gérer commandes et produits",
        ],
        notIncluded: [
          "Direction artistique et création graphique : le design vient du thème",
          "Rédaction des textes de marque et photographie produit",
          "Licence d'un thème premium, facturée à votre nom",
        ],
      },
      {
        name: "Essentiel",
        price: "3 500 €",
        priceValue: 3500,
        delay: "2 à 3 semaines",
        forWho:
          "Boutique avec une identité déjà posée, catalogue de 30 à 50 produits, besoin d'un parcours d'achat travaillé.",
        included: [
          "Thème personnalisé en profondeur : gabarits de collection et de fiche produit retravaillés",
          "Rédaction et structuration des fiches produits, jusqu'à 50 références",
          "Parcours d'achat optimisé : panier, upsell simple, pages de réassurance",
          "Applications essentielles installées et configurées (avis, e-mails, analytics)",
          "Structure de collections pensée pour la navigation et le référencement",
          "Une heure de formation et document de prise en main",
        ],
        featured: true,
      },
      {
        name: "Sur mesure",
        price: "6 500 €",
        priceValue: 6500,
        delay: "4 à 6 semaines",
        forWho:
          "Marque établie, catalogue jusqu'à 100 produits, exigence de design et de différenciation.",
        included: [
          "Design entièrement créé pour votre marque, sur un thème Shopify dédié ou une architecture sur mesure",
          "Jusqu'à 100 produits, avec gabarits de fiches réutilisables",
          "Migration depuis WooCommerce, PrestaShop ou une autre plateforme, avec redirections",
          "Pages éditoriales : marque, engagements, guide des tailles, FAQ",
          "Optimisation de la vitesse et du référencement technique",
          "Formation et suivi de deux semaines après la mise en ligne",
        ],
      },
      {
        name: "Avancé",
        price: "à partir de 12 000 €",
        priceValue: 12000,
        delay: "8 semaines et plus",
        forWho:
          "Enseigne multilingue, vente en gros, abonnements, intégrations métier.",
        included: [
          "Architecture multilingue et multi-devises",
          "Parcours B2B, tarifs par client, devis et commandes en gros",
          "Abonnements et ventes récurrentes",
          "Intégration ERP, CRM ou logistique",
          "Shopify Plus si le volume le justifie",
          "Recette détaillée et accompagnement au lancement",
        ],
      },
    ],
    note:
      "Prix de départ hors taxes. L'abonnement Shopify (à partir de 36 € par mois), les applications payantes et la licence d'un thème premium ne sont pas inclus : ils sont pris à votre nom. Le clé en main ne comprend ni création graphique ni rédaction de marque, c'est ce qui explique son prix et son délai.",
  },
  sections: [
    {
      id: "theme",
      title: "Thème existant ou design sur mesure : comment choisir",
      paragraphs: [
        "Un thème Shopify n'est pas une solution au rabais. Les thèmes du marché, gratuits ou premium, sont testés, maintenus, compatibles avec les applications et souvent plus solides techniquement qu'un thème bricolé à la main. Personnalisé correctement, un bon thème donne une boutique propre, rapide et crédible, sans payer le prix d'un design créé de zéro.",
        "Le sur-mesure se justifie quand l'expérience d'achat fait partie de la promesse : une marque qui vend une esthétique, un packaging, un univers. Là, le thème devient un cadre trop visible, et le design doit être dessiné pour vous. Entre les deux existe une zone utile, celle de la personnalisation poussée : gabarits retravaillés, parcours d'achat optimisé, fiches produits travaillées.",
        "Le bon critère n'est pas le budget, c'est le nombre de clients que vous comptez convaincre avec l'image. Une boutique qui vend un produit banal a besoin d'un parcours d'achat sans friction. Une boutique qui vend une marque a besoin d'un design qu'on n'a jamais vu ailleurs.",
      ],
    },
    {
      id: "variation",
      title: "Ce qui fait varier le prix",
      paragraphs: [
        "Shopify facture l'abonnement, pas le nombre de produits. Le prix d'un projet dépend donc du travail de design, de contenu et de configuration, pas du volume du catalogue au-delà d'un certain seuil.",
      ],
      list: [
        {
          title: "Le nombre de produits travaillés",
          text: "Importer 20 produits depuis un tableur prend une journée. Rédiger 100 fiches avec titres, descriptions, variantes et images, c'est plusieurs semaines. C'est souvent le premier poste sous-estimé.",
        },
        {
          title: "La migration",
          text: "Passer de WooCommerce ou PrestaShop à Shopify demande de reprendre produits, clients, commandes et URL. Sans redirections, le référencement existant part en fumée.",
        },
        {
          title: "Les applications",
          text: "Avis clients, e-mails, abonnements, fidélité : chaque application a un coût mensuel et demande une configuration. Elles s'additionnent vite, et elles doivent être choisies, pas empilées.",
        },
        {
          title: "Le multilingue et le B2B",
          text: "Deux langues, des tarifs par client, des devis : ce sont des fonctionnalités Shopify Plus ou des applications dédiées, avec un budget et un délai à la mesure.",
        },
        {
          title: "Les contenus",
          text: "Photos produits, textes de marque, pages éditoriales : fournis par vous, le projet avance vite. À produire, ils changent le calendrier.",
        },
      ],
    },
    {
      id: "recurrent",
      title: "Les coûts récurrents Shopify, sans surprise",
      paragraphs: [
        "Shopify est une plateforme en abonnement. En 2026, le plan de base tourne autour de 36 € par mois, et les plans supérieurs dépassent la centaine d'euros. Ce montant n'est jamais inclus dans un devis de création, et il ne faut pas l'oublier quand on compare avec WooCommerce, où l'hébergement remplace l'abonnement.",
        "S'y ajoutent les applications. Une moyenne de trois à cinq applications payantes par boutique est courante, de 10 à 50 € par mois chacune. Un thème premium coûte de 0 à 500 €, payé une fois. Enfin, les frais de transaction : ils dépendent du moyen de paiement et du plan, et baissent quand on utilise Shopify Payments.",
        "Le studio ne prend aucune commission sur ces montants. Tout est souscrit à votre nom, dans votre compte Shopify, pour que vous restiez propriétaire de votre boutique et de vos données.",
      ],
    },
    {
      id: "deroule",
      title: "Le déroulé, du cadrage à la mise en ligne",
      paragraphs: [
        "Pour une formule clé en main, la première étape est un choix de thème argumenté : deux ou trois options, avec ce qu'elles permettent et ce qu'elles ne permettent pas. Le client valide, on personnalise, on importe les produits, on recette le parcours d'achat sur mobile, et on met en ligne. Une à deux semaines si les contenus sont prêts.",
        "Pour le sur-mesure, on retrouve un cadrage écrit, des maquettes, deux séries de retours, une intégration et une recette complète. La migration s'ajoute en amont, avec un plan de redirections et un contrôle des pages qui génèrent déjà du trafic.",
        "Dans tous les cas, la formation fait partie du livrable. Gérer une commande, modifier un prix, créer une collection, rembourser un client : ce sont les gestes du quotidien, et ils s'apprennent en une heure.",
      ],
    },
  ],
  faq: [
    {
      question: "Une boutique clé en main à 2 400 €, c'est sérieux ?",
      answer:
        "Oui, à condition de savoir ce qu'on achète. Le prix correspond à la personnalisation d'un thème existant, pas à la création d'un design. Le thème porte la mise en page, le studio adapte les couleurs, les typographies, les sections et le parcours d'achat. C'est la bonne formule pour démarrer sans immobiliser 10 000 € dans un design.",
    },
    {
      question: "Combien de temps pour ouvrir la boutique ?",
      answer:
        "Une à deux semaines pour le clé en main, deux à trois pour la formule essentielle, quatre à six pour le sur-mesure. Le délai dépend surtout de la disponibilité des photos et des textes produits : c'est presque toujours là que le calendrier glisse.",
    },
    {
      question: "L'abonnement Shopify est-il compris dans le prix ?",
      answer:
        "Non. L'abonnement, à partir de 36 € par mois en 2026, est souscrit à votre nom, directement dans votre compte. Les applications payantes et la licence d'un thème premium suivent la même règle. C'est ce qui garantit que la boutique reste la vôtre.",
    },
    {
      question: "Pouvez-vous migrer ma boutique WooCommerce ou PrestaShop ?",
      answer:
        "Oui, c'est compris dans la formule sur mesure, avec reprise des produits, des clients et des commandes, plus un plan de redirections pour conserver le référencement. Une migration mal préparée est la première cause de perte de trafic sur ce type de projet.",
    },
    {
      question: "Shopify ou WooCommerce, comment choisir ?",
      answer:
        "Shopify si vous voulez vendre vite, sans gérer d'hébergement ni de mises à jour techniques, en acceptant un abonnement mensuel. WooCommerce si vous voulez garder la main sur le code, les extensions et l'hébergement, avec un peu plus de maintenance. Le studio fait les deux et le dit quand l'un est plus adapté que l'autre.",
    },
    {
      question: "Puis-je gérer mes produits moi-même ensuite ?",
      answer:
        "Oui. L'import et la prise en main sont prévus pour ça : ajouter un produit, gérer une collection, traiter une commande et rembourser un client s'apprennent en une heure. Le compte administrateur reste le vôtre.",
    },
    {
      question: "Le référencement est-il travaillé ?",
      answer:
        "Les bases oui : structure des collections, titres et descriptions de produits, balises, données structurées produit, vitesse, plan du site. La stratégie de contenu et le suivi de position sont une prestation séparée.",
    },
  ],
  cta: {
    subject: "Landing · Site Shopify",
    title: "Une boutique en ligne, sans détour",
    text: "Dites-moi ce que vous vendez et dans quel délai, je vous réponds avec la formule adaptée, du clé en main au sur-mesure.",
    label: "Cadrer ma boutique Shopify",
    projet: "site",
  },
  related: [
    {
      href: routes.guidePrixSite,
      label: "Prix d'un site internet en 2026",
      text: "Les fourchettes du marché et les coûts récurrents, sans langue de bois.",
    },
    {
      href: routes.landingWordpress,
      label: "Création de site WordPress",
      text: "Si vous préférez garder la main sur l'hébergement et le catalogue.",
    },
    {
      href: routes.landingSurMesure,
      label: "Création de site sur mesure",
      text: "Quand la boutique doit sortir du cadre d'un thème.",
    },
    {
      href: "/services/site-ecommerce",
      label: "Site et e-commerce",
      text: "La fiche service et les projets livrés par le studio.",
    },
  ],
  service: {
    name: "Création de boutique Shopify",
    serviceType: "Création de site e-commerce",
    description:
      "Création de boutiques Shopify : personnalisation de thème existant, design sur mesure, migration et configuration du paiement, des livraisons et des applications.",
  },
};

export const landingSurMesure: LandingData = {
  path: routes.landingSurMesure,
  meta: {
    title: "Création de site sur mesure : prix et formules 2026",
    description:
      "Site internet sur mesure en 2026 : trois formules à partir de 4 500 € HT, design et code dédiés. Ce qui est inclus, les délais et les prix du marché.",
  },
  kicker: "Prestation · Site sur mesure",
  h1: "Création de site sur mesure, design et code dédiés à votre marque",
  lead:
    "Un site sur mesure ne partage sa mise en page avec aucun autre. Chaque gabarit est conçu pour votre activité, puis développé à la main. C'est plus long qu'un thème, c'est aussi ce qui donne un site qu'on ne trouve nulle part ailleurs.",
  aeo: {
    question: "Combien coûte un site internet sur mesure ?",
    answer:
      "Comptez 4 500 € HT pour un site sur mesure de 5 à 8 pages avec design unique et développement dédié, 8 000 € HT pour un site étendu de 10 à 15 pages avec CMS, réservation ou espace client, et à partir de 15 000 € HT pour une plateforme métier avec API et comptes utilisateurs. À titre de repère, la médiane du marché français en 2026 se situe autour de 5 000 €, la moitié des projets entre 3 000 € et 18 000 €.",
  },
  grid: {
    id: "formules",
    title: "Les trois formules",
    intro:
      "Trois niveaux, du site vitrine sur mesure à la plateforme métier. Chaque niveau se distingue par le nombre de gabarits, les fonctionnalités et le temps de développement.",
    tiers: [
      {
        name: "Site sur mesure",
        price: "4 500 €",
        priceValue: 4500,
        delay: "3 à 4 semaines",
        forWho:
          "Marque ou indépendant qui veut un site rapide, unique et sans back office à maintenir.",
        included: [
          "Design unique, créé pour votre marque, 5 à 8 pages",
          "Développement dédié, sans thème ni constructeur de pages",
          "Animations et interactions mesurées, pas décoratives",
          "Performance travaillée : chargement rapide, images optimisées",
          "Bases techniques du référencement : structure, balises, données structurées, plan du site",
          "Recette mobile et mise en ligne accompagnée",
        ],
        notIncluded: [
          "Rédaction des textes et achat des images",
          "Back office : chaque modification de contenu passe par le studio, chiffrée à la journée",
        ],
      },
      {
        name: "Sur mesure étendu",
        price: "8 000 €",
        priceValue: 8000,
        delay: "5 à 6 semaines",
        forWho:
          "Entreprise avec plusieurs offres, un blog, un espace client ou un parcours de réservation.",
        included: [
          "10 à 15 pages et un blog alimenté par un CMS léger",
          "Espace client ou parcours de réservation selon le besoin",
          "Deux langues avec structure dédiée",
          "Formulaires avancés, connexion à un outil métier si nécessaire",
          "Optimisation de la vitesse et du référencement technique",
          "Formation à la publication et document de prise en main",
        ],
        featured: true,
      },
      {
        name: "Plateforme métier",
        price: "à partir de 15 000 €",
        priceValue: 15000,
        delay: "8 semaines et plus",
        forWho:
          "Activité dont le site est l'outil de travail : comptes, données, API, logique métier.",
        included: [
          "Application web sur mesure, avec base de données et comptes utilisateurs",
          "API et intégrations avec vos outils existants",
          "Logique métier spécifique et règles de gestion",
          "Tests automatisés et environnement de préproduction",
          "Documentation technique et accompagnement à la reprise",
        ],
      },
    ],
    note:
      "Prix de départ hors taxes. Les coûts récurrents (domaine, hébergement, services tiers) restent à votre nom. Sur un site sur mesure, les évolutions de contenu passent par le studio, sauf si un CMS est explicitement prévu dans la formule.",
  },
  sections: [
    {
      id: "difference",
      title: "Sur mesure ou thème acheté : la vraie différence",
      paragraphs: [
        "Un thème acheté coûte moins cher parce qu'il est déjà conçu, testé et amorti sur des milliers de sites. Le sur-mesure coûte plus cher parce que quelqu'un dessine, code et recette une mise en page qui n'existe qu'ici. La différence ne se voit pas sur la page d'accueil, elle se voit sur les pages intérieures, celles où un thème générique commence à montrer ses limites.",
        "Le sur-mesure se justifie quand la structure de vos contenus ne rentre pas dans les cases d'un thème, quand la performance est un enjeu commercial, ou quand votre site est un argument de vente en soi. Il se justifie moins pour une vitrine de cinq pages qui ne bougera pas pendant trois ans, où un WordPress bien fait suffit largement, à 2 750 €.",
        "Il faut aussi assumer la contrepartie : sans back office, chaque changement de texte passe par le studio. Un site statique sur mesure est rapide et sûr, mais il n'est pas autonome. C'est un choix, pas un défaut, et il doit être posé dès le devis.",
      ],
    },
    {
      id: "variation",
      title: "Ce qui fait varier le prix",
      paragraphs: [
        "Sur un projet sur mesure, le prix suit le nombre de gabarits à concevoir et le nombre de règles métier à coder. Le nombre de pages, lui, compte peu : une fois le gabarit créé, ajouter une page est une opération de contenu.",
      ],
      list: [
        {
          title: "Les gabarits",
          text: "Accueil, page service, étude de cas, article, contact, page outil : chaque modèle distinct demande design, intégration et recette. C'est le premier facteur de prix.",
        },
        {
          title: "Les fonctionnalités",
          text: "Réservation, espace client, formulaire conditionnel, calcul automatique, connexion à une API : chacune ajoute du développement et des tests, parfois un serveur.",
        },
        {
          title: "Le contenu",
          text: "Un site sur mesure met en valeur des contenus soignés. Si les textes et les images ne sont pas prêts, la mise en page ne peut pas être finalisée.",
        },
        {
          title: "Les langues",
          text: "Deux langues, c'est deux structures, deux navigations et parfois deux tons éditoriaux. Ce n'est jamais une simple duplication.",
        },
        {
          title: "Les allers-retours",
          text: "Deux séries de retours sur maquettes sont comprises. Chaque série supplémentaire se facture à la journée et décale la mise en ligne.",
        },
      ],
    },
    {
      id: "technique",
      title: "Les technologies, et pourquoi elles comptent",
      paragraphs: [
        "Le studio développe les sites sur mesure en Next.js, avec un rendu statique quand c'est possible. Concrètement, cela veut dire des pages servies très vite, une base saine pour le référencement, et un site qui reste debout quand un plugin ne décide pas de tomber.",
        "Ce choix a une conséquence à connaître : pas de WordPress, donc pas de back office standard. Les contenus qui changent souvent, comme un blog ou un catalogue, sont branchés sur un CMS léger ou sur l'interface d'administration du studio. Tout le reste est figé, ce qui est précisément ce qui rend le site rapide et sûr.",
        "À l'inverse, si vous voulez publier chaque semaine sans dépendre de personne, WordPress reste plus adapté. Ce n'est pas une question de modernité, c'est une question d'usage.",
      ],
    },
    {
      id: "delais",
      title: "Les délais, et ce qui les fait glisser",
      paragraphs: [
        "Trois à quatre semaines pour le premier niveau, cinq à six pour le niveau étendu, huit et plus pour une plateforme. Ces durées supposent des contenus disponibles à la date du cadrage.",
        "Ce qui fait glisser un projet n'est presque jamais le développement. Ce sont les arbitrages tardifs sur le design, les textes qui arrivent au compte-gouttes, et les demandes ajoutées en cours de route. C'est pour cette raison que le périmètre est écrit avant de commencer : un ajout en cours de route coûte plus cher que le même ajout prévu au départ, parce qu'il faut défaire et refaire.",
      ],
    },
  ],
  faq: [
    {
      question: "Pourquoi le sur mesure coûte-t-il plus cher qu'un WordPress ?",
      answer:
        "Parce que tout est créé : la mise en page, les gabarits, le code. Un WordPress part d'un thème existant, ce qui divise le temps de conception. Sur un site de cinq pages, l'écart est de l'ordre de 2 000 €, et il se justifie surtout quand la performance ou l'unicité du design sont des enjeux réels.",
    },
    {
      question: "Pourrai-je modifier mon site moi-même ?",
      answer:
        "Sur la formule de base, non : c'est un site statique, chaque changement passe par le studio. Sur la formule étendue, un CMS léger permet de publier des articles et de modifier certains blocs. Si l'autonomie est une priorité, mieux vaut choisir WordPress dès le départ.",
    },
    {
      question: "Quel est le délai réel ?",
      answer:
        "Trois à quatre semaines pour un site de 5 à 8 pages, cinq à six pour un site étendu, huit et plus pour une plateforme. Le délai dépend surtout de la disponibilité de vos contenus et de la réactivité des retours.",
    },
    {
      question: "Le site sera-t-il rapide ?",
      answer:
        "Le rendu statique et l'absence de plugins y contribuent fortement, à condition que les images soient optimisées et que les animations restent mesurées. La performance est contrôlée avant la mise en ligne, pas après.",
    },
    {
      question: "Que se passe-t-il si je veux ajouter une page plus tard ?",
      answer:
        "Une page qui réutilise un gabarit existant se facture à la journée. Une page qui demande un nouveau modèle de mise en page demande design, intégration et recette, donc un devis séparé.",
    },
    {
      question: "Le site m'appartient-il ?",
      answer:
        "Oui. Le code est livré dans un dépôt à votre nom, le domaine et l'hébergement aussi. Vous pouvez confier la maintenance à quelqu'un d'autre, ou repartir avec l'ensemble.",
    },
  ],
  cta: {
    subject: "Landing · Site sur mesure",
    title: "Un site qui n'existe qu'une fois",
    text: "Décrivez votre activité et ce que le site doit permettre, je vous réponds avec un périmètre, un délai et un prix de départ.",
    label: "Cadrer mon site sur mesure",
    projet: "site",
  },
  related: [
    {
      href: routes.guidePrixSite,
      label: "Prix d'un site internet en 2026",
      text: "Les fourchettes du marché, pour situer le sur-mesure par rapport au reste.",
    },
    {
      href: routes.landingWordpress,
      label: "Création de site WordPress",
      text: "Si l'autonomie de publication compte plus que le design unique.",
    },
    {
      href: routes.guideAgenceFreelance,
      label: "Agence ou freelance",
      text: "Ce que change le choix de l'interlocuteur sur le prix et le suivi.",
    },
    {
      href: routes.services,
      label: "Les prestations du studio",
      text: "Le détail du périmètre écrit et le déroulé d'un projet.",
    },
  ],
  service: {
    name: "Création de site sur mesure",
    serviceType: "Développement de site internet",
    description:
      "Conception et développement de sites internet sur mesure : design unique, développement dédié, performance et référencement technique.",
  },
};

export const landings = [landingWordpress, landingShopify, landingSurMesure] as const;
