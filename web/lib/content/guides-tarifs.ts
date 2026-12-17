import { routes } from "@/lib/routes";

/**
 * Guides de prix de l'identité visuelle (P9) et de la charte graphique (P10).
 *
 * Les prix du studio reprennent la grille publique déjà appliquée sur
 * `/guides/prix-logo` : pack essence 1 900 €, identité complète 2 200 €, pack
 * complet 3 200 €, rebranding 3 500 €, charte graphique 1 200 €. Aucun chiffre
 * nouveau n'est inventé ici, deux offres sont simplement détaillées.
 *
 * Les repères de marché sont datés de 2026 et cités dans le texte : heysimon,
 * Damien Breton, Citron Sorbet et Ennoblir (septembre 2026). Ils servent à
 * situer, jamais à promettre un classement ni un prix ferme.
 */

type Row = { label: string; range: string; note: string };

export type TarifsData = {
  path: string;
  meta: { title: string; description: string };
  kicker: string;
  h1: string;
  lead: string;
  aeo: { question: string; answer: string };
  market: {
    id: string;
    title: string;
    intro: string;
    caption: string;
    head: readonly [string, string, string];
    rows: readonly Row[];
    after: string;
  };
  tiers: {
    id: string;
    title: string;
    intro: string;
    caption: string;
    rows: readonly { offre: string; prix: string; contenu: string }[];
    note: string;
  };
  factors: {
    id: string;
    title: string;
    intro: string;
    items: readonly { title: string; text: string }[];
  };
  method: { id: string; title: string; paragraphs: readonly string[] };
  faq: readonly { question: string; answer: string }[];
  cta: { subject: string; title: string; text: string; label: string };
  related: readonly { href: string; label: string; text: string }[];
  service: {
    name: string;
    serviceType: string;
    description: string;
    offers: readonly { name: string; price: number; description: string }[];
  };
};

export const guidePrixIdentite: TarifsData = {
  path: routes.guidePrixIdentite,
  meta: {
    title: "Prix d'une identité visuelle en 2026",
    description:
      "Combien coûte une identité visuelle en 2026 : fourchettes du marché, contenu réel des livrables, temps de travail et prix pratiqués, du pack au rebranding.",
  },
  kicker: "Guide · Identité visuelle",
  h1: "Combien coûte une identité visuelle en 2026 ?",
  lead:
    "Une identité visuelle n'est pas un logo agrandi. C'est un système : un signe, des couleurs, des typographies, des règles d'usage et des supports. Le prix suit ce périmètre, pas le nombre de fichiers livrés. Voici les fourchettes du marché et le détail de ce que coûte chaque niveau.",
  aeo: {
    question: "Quel est le prix d'une identité visuelle en 2026 ?",
    answer:
      "Comptez 600 à 2 500 € pour un logo seul, 1 200 à 4 500 € pour une identité visuelle complète chez un indépendant, et 5 000 à 15 000 € en agence. Chez le studio, l'identité démarre à 1 900 € pour un pack logo et charte, passe à 2 200 € pour l'identité complète, 3 200 € pour le pack complet avec supports, et 3 500 € pour un rebranding. Le prix dépend surtout du nombre de pistes, du nombre de retours, des déclinaisons et des supports inclus.",
  },
  market: {
    id: "marche",
    title: "Les fourchettes du marché",
    intro:
      "Repères 2026, hors taxes, tous prestataires confondus. Ils se recoupent : plus le livrable est un système complet, plus l'écart entre indépendant et agence se creuse.",
    caption: "Prix observés en 2026 pour un logo et une identité visuelle, hors taxes.",
    head: ["Livrable", "Fourchette", "Source et contexte"],
    rows: [
      {
        label: "Logo seul",
        range: "600 à 2 500 €",
        note: "heysimon, 2026 : du logo simple au logo travaillé avec recherche et déclinaisons.",
      },
      {
        label: "Identité visuelle complète",
        range: "1 200 à 4 500 €",
        note: "heysimon, 2026 : logo, palette, typographies, règles d'usage.",
      },
      {
        label: "Identité chez un indépendant expérimenté",
        range: "2 500 à 7 000 €",
        note: "Damien Breton, 2026 : avec recherche, déclinaisons et guide de marque.",
      },
      {
        label: "Identité en agence",
        range: "5 000 à 15 000 €",
        note: "Citron Sorbet, 2026 : atelier de positionnement, plusieurs intervenants.",
      },
      {
        label: "Charte graphique seule",
        range: "900 à 2 500 €",
        note: "heysimon, 2026 : document de règles, hors création du logo.",
      },
    ],
    after:
      "Ces écarts ne racontent pas la qualité, ils racontent le périmètre. À 600 €, on dessine un signe. À 4 500 €, on construit un système avec ses règles, ses déclinaisons et ses supports. Entre les deux, ce qui change n'est pas le talent, c'est le nombre de décisions prises et documentées.",
  },
  tiers: {
    id: "prix",
    title: "Les prix pratiqués ici",
    intro:
      "Prix de départ, hors taxes, décembre 2026. Le devis les précise selon le nombre de pistes, de retours et de supports inclus.",
    caption: "Grille du studio pour l'identité visuelle, hors taxes.",
    rows: [
      {
        offre: "Pack Identité Essentiel",
        prix: "1 900 €",
        contenu:
          "Logo décliné, palette, typographies, règles d'usage de base, mini-guide PDF et deux supports au choix",
      },
      {
        offre: "Identité visuelle complète",
        prix: "2 200 €",
        contenu:
          "Logo, trois pistes, déclinaisons, palette, typographies, déclinaisons sur fonds, guide de marque",
      },
      {
        offre: "Pack Identité Complet",
        prix: "3 200 €",
        contenu:
          "Identité complète, carte de visite, signature e-mail, modèles réseaux sociaux, guide détaillé",
      },
      {
        offre: "Rebranding",
        prix: "3 500 €",
        contenu:
          "Reprise d'une identité existante : audit, conservation des acquis, nouveau système et plan de migration",
      },
    ],
    note:
      "Les options se chiffrent à part : piste supplémentaire 350 €, série de retours supplémentaire 250 €, pictogramme 275 €, plaquette 1 000 €. Les fichiers sources (AI, SVG, PDF) sont toujours livrés.",
  },
  factors: {
    id: "facteurs",
    title: "Ce qui fait varier le prix",
    intro:
      "Cinq postes expliquent l'écart entre deux devis d'apparence identique. Aucun n'est décoratif : chacun correspond à des heures réelles.",
    items: [
      {
        title: "Le nombre de pistes",
        text: "Deux pistes donnent un choix. Trois pistes donnent une vraie direction, avec des partis pris différents. Chaque piste supplémentaire coûte du temps de recherche et de dessin, et se facture.",
      },
      {
        title: "Le nombre de retours",
        text: "Deux séries de retours sont comprises. Au-delà, on ne corrige plus, on redessine : ce n'est pas le même travail, et c'est pourquoi les séries supplémentaires sont facturées.",
      },
      {
        title: "Les déclinaisons",
        text: "Un logo doit tenir en icône, en horizontal, en vertical, en une couleur, en négatif et sur photo. Chaque déclinaison est dessinée et testée, pas automatiquement générée.",
      },
      {
        title: "Les supports inclus",
        text: "Carte de visite, signature e-mail, modèles réseaux sociaux, plaquette : chaque support est une mise en page à concevoir, avec ses règles et ses fichiers d'impression.",
      },
      {
        title: "Le document de règles",
        text: "Un mini-guide de dix pages et un brand book de cinquante pages ne demandent pas le même travail d'écriture et de mise en page. C'est souvent le poste le plus sous-estimé.",
      },
    ],
  },
  method: {
    id: "temps",
    title: "Le temps de travail derrière le prix",
    paragraphs: [
      "À 500 € la journée, l'identité complète à 2 200 € représente un peu plus de quatre jours de travail. Ce n'est pas une marge, c'est le temps réel : brief et recherche, trois pistes, deux séries de retours, déclinaisons, palette, typographies, mise en page du guide.",
      "Le pack complet à 3 200 € ajoute deux à trois jours de mise en page sur les supports. Le rebranding à 3 500 € ajoute l'audit de l'existant et le plan de migration, qui prennent du temps avant même le premier trait.",
      "Un devis à 600 € pour la même chose n'est pas moins cher, il est plus court : moins de pistes, moins de retours, pas de guide, parfois des fichiers non modifiables. C'est un choix légitime pour tester une activité, à condition de le savoir avant de signer.",
    ],
  },
  faq: [
    {
      question: "Identité visuelle et logo, quelle différence ?",
      answer:
        "Le logo est un signe. L'identité visuelle est le système qui l'entoure : couleurs, typographies, règles d'usage, déclinaisons, supports. Un logo seul suffit rarement à tenir une communication cohérente, parce qu'il ne dit pas comment l'utiliser.",
    },
    {
      question: "Pourquoi une identité coûte-t-elle plus cher qu'un logo ?",
      answer:
        "Parce qu'il y a plus de livrables et plus de décisions. Un logo demande du dessin et des retours. Une identité demande en plus une palette testée en situation, des typographies choisies pour le web et le print, des déclinaisons, un document de règles et parfois des supports.",
    },
    {
      question: "Les fichiers sources sont-ils livrés ?",
      answer:
        "Oui, systématiquement : AI, SVG, PDF et PNG, avec les versions couleur, noir et blanc, fond transparent et les déclinaisons. Un logo livré en JPEG seul ne vous appartient pas vraiment : vous ne pouvez ni l'agrandir, ni le modifier.",
    },
    {
      question: "Combien de temps prend une identité visuelle ?",
      answer:
        "De deux à trois semaines pour un pack essentiel, quatre à six pour une identité complète avec supports, six à huit pour un rebranding. Le délai dépend surtout de la réactivité des retours, pas du temps de dessin.",
    },
    {
      question: "Faut-il refaire son identité quand on change de positionnement ?",
      answer:
        "Pas toujours. Un rebranding peut conserver le signe et faire évoluer le système : couleurs, typographies, ton, supports. C'est souvent moins coûteux et moins risqué que tout recommencer, surtout si la marque a déjà une reconnaissance.",
    },
    {
      question: "Une identité visuelle suffit-elle pour être cohérent ?",
      answer:
        "Elle donne les règles. Encore faut-il les appliquer. C'est pour cela que le guide de marque existe : sans document, chaque support réinvente la marque, et l'identité se dilue en quelques mois.",
    },
  ],
  cta: {
    subject: "Guide · Prix identité",
    title: "Une identité qui tient dans le temps",
    text: "Dites-moi où en est votre marque, je vous réponds avec le niveau adapté, les livrables et un devis écrit.",
    label: "Cadrer mon identité",
  },
  related: [
    {
      href: routes.guidePrixLogo,
      label: "Prix d'un logo professionnel en 2026",
      text: "Les paliers du logo seul, du signe dessiné au logo décliné.",
    },
    {
      href: routes.guidePrixCharte,
      label: "Combien coûte une charte graphique",
      text: "Le document de règles, séparément de la création du logo.",
    },
    {
      href: routes.calculateurBudgetIdentite,
      label: "Calculateur de budget identité",
      text: "Estimez votre budget en trois minutes, avec les mêmes fourchettes.",
    },
    {
      href: routes.services,
      label: "Les prestations du studio",
      text: "Le détail du périmètre écrit et le déroulé d'un projet.",
    },
  ],
  service: {
    name: "Identité visuelle",
    serviceType: "Création d'identité de marque",
    description:
      "Création d'identités visuelles : logo, palette, typographies, déclinaisons, règles d'usage et supports, avec les fichiers sources livrés.",
    offers: [
      { name: "Pack Identité Essentiel", price: 1900, description: "Logo décliné, palette, typographies, règles d'usage et deux supports." },
      { name: "Identité visuelle complète", price: 2200, description: "Logo, trois pistes, déclinaisons, guide de marque." },
      { name: "Pack Identité Complet", price: 3200, description: "Identité complète avec carte de visite, signature e-mail et modèles réseaux." },
      { name: "Rebranding", price: 3500, description: "Audit de l'existant, nouveau système et plan de migration." },
    ],
  },
};

export const guidePrixCharte: TarifsData = {
  path: routes.guidePrixCharte,
  meta: {
    title: "Prix d'une charte graphique en 2026",
    description:
      "Combien coûte une charte graphique en 2026 : fourchettes du marché, contenu du document et prix pratiqués, de la mini-charte au brand book.",
  },
  kicker: "Guide · Charte graphique",
  h1: "Combien coûte une charte graphique en 2026 ?",
  lead:
    "La charte graphique est le mode d'emploi de la marque : couleurs, typographies, règles d'usage, mises en situation. Elle se vend parfois avec le logo, souvent séparément. Voici ce que coûte le document seul, selon son épaisseur et son niveau de détail.",
  aeo: {
    question: "Quel est le prix d'une charte graphique en 2026 ?",
    answer:
      "Comptez 300 à 800 € pour une mini-charte, 1 500 à 2 500 € chez un indépendant confirmé pour une charte complète, et 5 000 à 15 000 € en agence pour une charte stratégique. Chez le studio, la mini-charte démarre à 700 €, la charte complète est à 1 200 € et le brand book à 3 200 €. Le prix dépend du nombre de pages, des déclinaisons documentées et du niveau d'accompagnement, pas de la mise en page seule.",
  },
  market: {
    id: "marche",
    title: "Les fourchettes du marché",
    intro:
      "Repères 2026, hors taxes. La même expression désigne des documents très différents : dix pages de règles d'usage ou soixante pages de plateforme de marque.",
    caption: "Prix observés en 2026 pour une charte graphique, hors taxes.",
    head: ["Niveau", "Fourchette", "Source et contexte"],
    rows: [
      {
        label: "Mini-charte",
        range: "300 à 800 €",
        note: "Citron Sorbet, 2026 : palette, typographies, règles de base, document court.",
      },
      {
        label: "Charte basique",
        range: "500 à 1 500 €",
        note: "Ennoblir, septembre 2026 : document d'usage à partir d'un logo existant.",
      },
      {
        label: "Charte d'un indépendant confirmé",
        range: "1 500 à 2 500 €",
        note: "Citron Sorbet, 2026 : déclinaisons, mises en situation, guide complet.",
      },
      {
        label: "Charte stratégique",
        range: "3 000 à 15 000 €",
        note: "Ennoblir, septembre 2026 : positionnement, ton de voix, système complet.",
      },
      {
        label: "Charte en agence",
        range: "5 000 à 15 000 €",
        note: "Citron Sorbet, 2026 : plusieurs intervenants, ateliers, brand book.",
      },
    ],
    after:
      "Le mot charte recouvre donc deux marchés. D'un côté le document d'usage, court, factuel, destiné à éviter les erreurs. De l'autre le brand book, qui fixe aussi le positionnement et le ton. Comparer les deux sur le seul prix n'a pas de sens.",
  },
  tiers: {
    id: "prix",
    title: "Les prix pratiqués ici",
    intro:
      "Prix de départ, hors taxes, décembre 2026. La charte peut venir avec la création du logo, ou s'ajouter à un logo existant.",
    caption: "Grille du studio pour la charte graphique, hors taxes.",
    rows: [
      {
        offre: "Mini-charte",
        prix: "700 €",
        contenu:
          "Palette et typographies, règles de base, versions du logo, dix à quinze pages, à partir d'un logo existant",
      },
      {
        offre: "Charte complète",
        prix: "1 200 €",
        contenu:
          "Logo et déclinaisons, palette étendue, typographies, mises en situation print et web, trente à quarante pages",
      },
      {
        offre: "Brand book",
        prix: "3 200 €",
        contenu:
          "Plateforme de marque, ton de voix, iconographie, gabarits de supports, soixante pages et fichiers sources",
      },
    ],
    note:
      "La charte est comprise dans les offres d'identité à partir du pack Essentiel. Si elle s'ajoute à une identité déjà livrée par le studio, le prix est ajusté pour ne pas facturer deux fois le même travail.",
  },
  factors: {
    id: "facteurs",
    title: "Ce qui fait varier le prix",
    intro:
      "Une charte ne coûte pas cher à imprimer, elle coûte cher à écrire : chaque règle doit être testée sur des cas réels avant d'être écrite.",
    items: [
      {
        title: "Le nombre de pages",
        text: "Dix pages suffisent pour éviter les erreurs courantes. Quarante pages documentent les mises en situation, les supports et les déclinaisons. Soixante pages ajoutent la plateforme de marque et le ton.",
      },
      {
        title: "Le logo est-il déjà fait",
        text: "Partir d'un logo existant réduit le travail. Le recréer en même temps change le périmètre : c'est une identité, pas une charte.",
      },
      {
        title: "Les déclinaisons à documenter",
        text: "Réseaux sociaux, print, signalétique, packaging, web : chaque support ajoute des règles et des exemples visuels à produire.",
      },
      {
        title: "Les mises en situation",
        text: "Une charte se juge sur ses exemples. Produire des maquettes d'application réelles demande du temps de mise en page, souvent plus que la rédaction des règles.",
      },
      {
        title: "Le niveau stratégique",
        text: "Positionnement, promesse, ton de voix : un brand book engage un travail d'écriture et d'atelier qui n'a rien à voir avec une charte d'usage.",
      },
    ],
  },
  method: {
    id: "temps",
    title: "Le temps de travail derrière le prix",
    paragraphs: [
      "La mini-charte à 700 € représente une journée à une journée et demie : extraction des couleurs, choix typographiques, règles de base, mise en page courte. C'est le format utile quand l'identité existe déjà mais que personne ne sait comment l'appliquer.",
      "La charte complète à 1 200 € couvre deux à trois jours : déclinaisons, tests sur des supports réels, rédaction des règles, mise en page soignée. C'est le niveau qui évite 90 % des erreurs d'application.",
      "Le brand book à 3 200 € demande une semaine et plus, parce qu'il commence par un travail de fond sur le positionnement, avant même la mise en page. C'est un document de direction, pas un mode d'emploi.",
    ],
  },
  faq: [
    {
      question: "Une charte graphique est-elle obligatoire ?",
      answer:
        "Non, aucune obligation légale. Mais sans document écrit, chaque prestataire réinterprète la marque : un imprimeur, un développeur et un community manager ne feront pas les mêmes choix. La charte est ce qui garantit la cohérence dans le temps.",
    },
    {
      question: "Puis-je faire une charte sans refaire mon logo ?",
      answer:
        "Oui, c'est le cas le plus fréquent pour une mini-charte ou une charte complète. On documente l'existant, on corrige les incohérences et on fixe les règles. Si le logo est techniquement inutilisable, un nettoyage est proposé avant.",
    },
    {
      question: "Quelle différence entre charte graphique et brand book ?",
      answer:
        "La charte dit comment utiliser la marque : couleurs, typographies, logo, règles. Le brand book dit aussi ce qu'elle est : positionnement, promesse, ton de voix, territoires visuels. Le second contient la première, avec une couche stratégique.",
    },
    {
      question: "Dans quel format est livrée la charte ?",
      answer:
        "En PDF prêt à partager, plus les fichiers sources quand le niveau le prévoit. Un PDF suffit à la plupart des prestataires ; les sources servent si vous devez faire évoluer le document ou adapter des gabarits.",
    },
    {
      question: "Combien de temps pour rédiger une charte ?",
      answer:
        "D'une journée pour une mini-charte à une semaine et plus pour un brand book. Le temps dépend surtout du nombre d'exemples à produire et de la disponibilité des informations sur la marque.",
    },
    {
      question: "La charte couvre-t-elle le web et les réseaux sociaux ?",
      answer:
        "Oui à partir de la charte complète : versions du logo pour les avatars, couleurs accessibles, typographies web, gabarits de posts. C'est même le support le plus souvent mal appliqué, donc celui qui demande le plus d'exemples.",
    },
  ],
  cta: {
    subject: "Guide · Prix charte",
    title: "Des règles claires, une marque cohérente",
    text: "Dites-moi ce que vous avez déjà et ce que vous voulez verrouiller, je vous réponds avec le niveau de charte adapté.",
    label: "Cadrer ma charte",
  },
  related: [
    {
      href: routes.guidePrixIdentite,
      label: "Prix d'une identité visuelle",
      text: "Le système complet : logo, palette, typographies et supports.",
    },
    {
      href: routes.guidePrixLogo,
      label: "Prix d'un logo professionnel en 2026",
      text: "Le signe seul, ses pistes et ses déclinaisons.",
    },
    {
      href: routes.calculateurBudgetIdentite,
      label: "Calculateur de budget identité",
      text: "Une estimation en trois minutes, avec les mêmes fourchettes.",
    },
    {
      href: routes.services,
      label: "Les prestations du studio",
      text: "Le détail du périmètre écrit et le déroulé d'un projet.",
    },
  ],
  service: {
    name: "Charte graphique",
    serviceType: "Création de charte graphique",
    description:
      "Rédaction et mise en page de chartes graphiques : palette, typographies, règles d'usage, déclinaisons et mises en situation print et web.",
    offers: [
      { name: "Mini-charte", price: 700, description: "Palette, typographies et règles de base à partir d'un logo existant." },
      { name: "Charte complète", price: 1200, description: "Déclinaisons, mises en situation print et web, trente à quarante pages." },
      { name: "Brand book", price: 3200, description: "Plateforme de marque, ton de voix, iconographie, gabarits et soixante pages." },
    ],
  },
};

export const guidesTarifs = [guidePrixIdentite, guidePrixCharte] as const;
