// Textes de la page « prompts key art GTA VI », en français et en anglais.
// Le socle des prompts reste en anglais dans keyartV3.ts : on ne traduit pas
// un prompt, on traduit l'interface qui l'entoure.
//
// L'anglais est la langue par défaut de la page ; le français est servi par le
// sélecteur flottant. Aucune donnée n'est envoyée au serveur : la bascule se
// fait côté navigateur.

import { IMAGE_MODEL, PROMPT_VERSION, REFERENCE_RULE } from "./keyartV3";

export type Lang = "en" | "fr";

export const LANGS: Lang[] = ["en", "fr"];

export const DEFAULT_LANG: Lang = "en";

const fr = {
  meta: {
    title: "Prompts key art Rockstar GTA VI · GPT Image 2.6",
    description:
      "Quatre prompts key art Rockstar GTA VI prêts à copier, réglés pour GPT Image 2.6, et un composeur pour changer sujet, cadrage et format.",
  },
  aeo: {
    question: "Comment écrire un prompt key art façon Rockstar GTA VI pour GPT Image 2.6 ?",
    answer:
      "On sépare ce qui définit le style de ce qui décrit la scène. Cinq blocs restent verrouillés : style master, palette en hexadécimaux, technique décrite en positif et en négatif, exclusions, caméra en contre-plongée. Quatre lignes seulement changent : format, cadrage, sujet, arrière-plan. Le prompt s’ouvre sur le style et se ferme sur « No text, no logo. », parce qu’un modèle lit le début et la fin et perd le milieu.",
  },
  faqTitle: "Questions fréquentes",
  sw: {
    label: "Langue de la page",
    fr: "Français",
    en: "English",
  },
  hero: {
    kicker: "Ressources · Direction artistique",
    kickerMore: "Composeur",
    badge: "modèle unique",
    titlePre: "Le key art Rockstar ",
    titleAccent: "GTA VI",
    titlePost: ", et son prompt GPT Image 2.6, en trois clics.",
    lead: `Quatre prompts complets sont prêts à copier, réglés pour ${IMAGE_MODEL} et pour lui seul. Une image de référence reste obligatoire : c’est elle que le socle échantillonne.`,
    ctaPrimary: "Voir la série",
    ctaSecondary: "Composer mon prompt",
    credit: "Key art de la série · Chennai, heure bleue",
  },
  rules: {
    aria: "Conditions d’utilisation des prompts",
    modelTitle: `Un seul modèle : ${IMAGE_MODEL}`,
    modelText:
      "La série a été réglée sur ce modèle. Ailleurs, le rendu glisse vers le comic ou le poster brillant.",
    refTitle: "Une référence obligatoire",
    refText: `${REFERENCE_RULE} Sans elle, le prompt n’a rien à échantillonner.`,
    refAlt: "Aperçu de la référence : duo masqué devant une station-service, heure bleue.",
    refDl: "Télécharger la référence",
    refMeta: "JPG 2560 × 2560",
    credit:
      "Référence : key art officiel de GTA VI, Rockstar Games. Utilisée ici comme maître de style pour une étude, sans affiliation avec l’éditeur.",
  },
  serie: {
    num: "01 · La série",
    title: "Quatre prompts GPT Image 2.6, prêts à copier",
    lead: "Plan américain, une seule image de référence. Copiez le prompt, joignez la référence, générez. Les quatre sortent du même socle : c’est ce qui fait la série.",
    plate: "Planche",
    copy: "Copier le prompt",
    read: "Lire le prompt complet",
    note: "Ces quatre prompts sont en plan américain et en 4:5. Pour un autre cadrage ou un autre format, passez par le composeur : il réécrit uniquement la ligne concernée.",
    roles: {
      ajith: { role: "Pilote, voie des stands", scene: "Pit lane au crépuscule, GT blanche à livrée rouge et jaune" },
      anupama: { role: "Duo masqué, Chennai", scene: "Avenue au crépuscule, gare de Chennai et phare en fond" },
      nayanthara: { role: "Robe de soirée, pistolet", scene: "Rooftop fleuri, gopuram au loin" },
      trisha: { role: "Duo en sari, route côtière", scene: "Route mouillée, Ambassador portière ouverte" },
    },
  },
  composer: {
    num: "02 · Le composeur",
    title: "Vous choisissez la scène. Le style ne bouge pas.",
    lead: "Tout se passe dans votre navigateur : aucun prompt n’est envoyé ni enregistré sur le serveur. Cinq blocs sont verrouillés, quatre lignes se composent avec vos choix.",
    refStep: "La référence",
    refHint: "@Image1",
    refLead: "Joignez cette image en @Image1, dans la même conversation que le prompt.",
    refNote: "C’est elle que le socle échantillonne : palette, grain, lumière. Le prompt ne décrit que la scène.",
    refDl: "Télécharger la référence",
    refAlt: "Référence de style de la série.",
    subjectStep: "Le sujet",
    subjectHint: "un nom suffit",
    nameLabel: "Nom ou description du sujet",
    namePlaceholder: "Ex. Ajith Kumar, ou votre prénom",
    faceCheck: "Ma photo de visage est jointe en @Image2. Le prompt demande de reprendre la ressemblance.",
    faceNote: "Laissez vide pour un personnage inventé. Les deux images restent dans la conversation : rien à téléverser ici.",
    reset: "Réinitialiser",
    adjust: "Préciser le personnage",
    adjustHint: "facultatif",
    traitsLabel: "Traits du visage et des cheveux",
    traitsPlaceholder: "cheveux courts gris, barbe taillée",
    outfitLabel: "Tenue",
    outfitPlaceholder: "white race suit with red collar",
    postureLabel: "Accessoire et posture",
    posturePlaceholder: "helmet under one arm, standing still",
    bgLabel: "Arrière-plan",
    bgPlaceholder: "pit lane au crépuscule, voiture derrière",
    adjustFoot: "Un champ vide disparaît avec sa virgule.",
    framingStep: "Le cadrage",
    framingHint: "c’est la distance",
    framingNote: "La caméra ne bouge pas : contre-plongée, dix à quinze degrés. Seule la distance change.",
    formatStep: "Le format",
    formatHint: "le prompt sort en 4:5",
    promptKicker: "Prompt assemblé",
    promptCount: "caractères",
    promptLock: "socle verrouillé",
    copy: "Copier",
    copied: "Copié",
    hint: "Commence par un nom ou une description.",
    show: "Voir le prompt",
    hide: "Masquer le prompt",
    socleLink: "Socle verrouillé : cinq blocs identiques d’un prompt à l’autre.",
    socleLinkCta: "Voir les dix blocs",
    legendTitle: "Ce qui est verrouillé",
    legendFoot: "Seuls le format, le cadrage, le sujet et l’arrière-plan changent.",
    previewAria: "Aperçu du prompt",
    plateKicker: "Key art · aperçu",
    plateNote: "Aperçu de composition, pas l’image finale. Le prompt se lit dans la colonne de gauche.",
    plateLabel: "Aperçu de composition",
    emptyName: "Votre sujet",
    roleFace: "Visage : @Image2",
    roleFree: "Sujet libre",
    emptyScene: "Décor à définir",
    framings: {
      wide: { label: "Plan large", short: "Large" },
      american: { label: "Plan américain", short: "Américain" },
      waist: { label: "Plan taille", short: "Taille" },
      close: { label: "Gros plan", short: "Gros plan" },
      full: { label: "Plan pied", short: "Pied" },
    },
    formats: {
      "4:5": "4:5 vertical",
      "2:3": "2:3 vertical, affiche",
      "16:9": "16:9 horizontal, bannière",
      "9:16": "9:16 vertical, story",
    },
    warnings: {
      format: "diffère de la référence carrée : la composition sera recomposée.",
      close: "Gros plan avec un arrière-plan chargé : réduisez-le à deux formes plates, le cadrage va l’écraser.",
    },
  },
  socle: {
    num: "03 · Le socle",
    title: "Dix blocs, un seul ordre",
    intro: "Un modèle lit le début et la fin, il perd le milieu. Cinq blocs fixes ouvrent le prompt, une ligne finale le ferme, quatre lignes seulement décrivent la scène.",
    paletteLabel: "Palette échantillonnée",
    copyPalette: "Copier la palette",
    tagLocked: "fixe",
    tagVariable: "variable",
    tagFinal: "ligne finale",
    without: "Sans lui",
    details: "Lire les cinq blocs fixes et la ligne finale, au caractère près",
    detailsIntro: "Ne reformulez pas ces textes. Une virgule déplacée suffit à faire glisser le rendu vers le poster ou le comic.",
    blocs: {
      "01": { role: "Dit que l’image jointe est un maître de style, pas une inspiration.", casse: "Poster glossy, matière inventée." },
      "02": { role: "Fixe le cadre et le pixel : vertical 4:5, 1024 × 1280.", casse: "Recadrage après coup, style dilué." },
      "03": { role: "Six hex et une hiérarchie : deux teintes de fond, deux médianes, un clair, un accent.", casse: "Rose bonbon, violet néon." },
      "04": { role: "Décrit le rendu en positif et en négatif : formes fermées, dégradés maîtrisés, bord net sur la figure.", casse: "Comic, 3D, photo." },
      "05": { role: "Liste noire courte : contours, cel shading, peau plastique, fond flou.", casse: "Contours noirs autour des silhouettes." },
      "06": { role: "Contre-plongée unique, dix à quinze degrés, verticales droites.", casse: "Trapèze, horizon flottant." },
      "07": { role: "La distance et la coupe : plan large, américain, taille, gros plan, pied.", casse: "Personnages plein cadre, effet poster." },
      "08": { role: "Traits, tenue, accessoire tenu bas, un seul geste.", casse: "Pose générique, visage lisse." },
      "09": { role: "Deux plans maximum, le reste en silhouettes, sol mouillé qui porte le ciel.", casse: "Décor confus, figure noyée." },
      "10": { role: "Ferme la lecture sur la contrainte la plus dure à tenir.", casse: "Texte inventé sur la voiture." },
    },
  },
  gallery: {
    num: "04 · La galerie",
    title: "La planche contact",
    lead: "Sept key arts en 16:9. Cliquez sur un visuel pour le télécharger en pleine résolution.",
    dl: "Télécharger",
    dlAria: "Télécharger",
    note: "Sept key arts au format 16:9, à télécharger d’un clic : fond d’écran d’ordinateur, maquette, référence de style. Téléchargement libre pour un usage personnel. Pas de revente ni d’usage commercial sans accord écrit. Les visuels sont un travail de fan art, sans lien avec l’éditeur du jeu.",
    metas: {
      ajith: "voie des stands",
      anupama: "avenue de Chennai",
      nayanthara: "rooftop",
      trishavijay: "route côtière",
      rajini: "rue de Chennai",
      samantha: "plage urbaine",
      trisha: "station-service",
    },
  },
  traps: {
    num: "05 · Les pièges",
    title: "Huit symptômes, huit correctifs",
    lead: "Ils reviennent tous au même point : demander une ambiance au lieu de décrire une construction. Pour chaque symptôme, la cause probable et la phrase à ajouter.",
    fix: "Correctif",
    items: [
      { symptome: "Contours noirs, cel shading", cause: "Le modèle lit « illustration » comme « comic »", fix: "Renforcer « never around the figures »" },
      { symptome: "Peau plastique, fondu brillant", cause: "Le modèle glisse vers le rendu 3D ou l’aérographe", fix: "Ajouter « matte skin, hard terminator line »" },
      { symptome: "Rose bonbon, violet néon", cause: "Dérive GTA Miami", fix: "Les hex de PALETTE, jamais un nom de couleur seul" },
      { symptome: "Texte inventé sur la voiture", cause: "Le modèle meuble", fix: "« no lettering anywhere, plain colour panels only »" },
      { symptome: "Trapèze, verticales penchées", cause: "Caméra mal contrainte", fix: "« verticals stay vertical, no keystone »" },
      { symptome: "Personnage plein cadre, effet poster", cause: "Pas de cadrage", fix: "La ligne FRAMING est obligatoire, jamais vide" },
      { symptome: "Série incohérente", cause: "Socle modifié entre deux prompts", fix: "Socle verrouillé côté page, non éditable" },
      { symptome: "Style perdu", cause: "Format différent de la référence", fix: "Rester en 4:5 pour la série" },
    ],
  },
  method: {
    num: "06 · La méthode",
    title: "Quatre gestes, dans cet ordre",
    steps: [
      { num: "01", titre: "Joindre la référence", texte: "Une référence carrée 1:1, que le prompt recompose en 4:5. C’est elle qui donne le grain, la lumière et la finition. Le prompt ne la remplace pas, il la prolonge." },
      { num: "02", titre: "Partir d’un prompt de la série", texte: "Copiez l’un des quatre prompts complets, générez, comparez. Vous obtenez une base tenue avant de personnaliser quoi que ce soit." },
      { num: "03", titre: "Changer une variable", texte: "Un cadrage, un format, un sujet. Une seule ligne à la fois : c’est la condition pour savoir ce qui a produit l’écart." },
      { num: "04", titre: "Décliner sans casser", texte: "Gardez le socle tel quel et ne remplacez que le sujet et l’arrière-plan. Dix visuels plus tard, la série tient toujours." },
    ],
    note: "Pour une campagne complète, le même principe sert une identité : une grille, une palette, des règles écrites. C’est le travail de ",
    linkA: "direction artistique",
    noteB: ". Et si l’IA entre en production, ",
    linkB: "les automatisations",
    noteC: " montrent comment cadrer ces outils sans perdre la main sur le rendu.",
  },
  faq: [
    {
      question: "Pourquoi les cinq blocs fixes ne sont-ils pas modifiables ?",
      answer: "Parce que c’est le socle qui fait tenir une série. Si la palette, la technique ou la caméra changent d’un visuel à l’autre, les dix affiches ne se ressemblent plus. Le composeur les affiche en lecture seule et ne laisse varier que le format, le cadrage, le sujet et l’arrière-plan.",
    },
    {
      question: "Faut-il joindre une image de référence ?",
      answer: "Oui, et ce n’est pas optionnel. Le prompt commence par « @Image1 is the style master » : l’image jointe donne le grain, la lumière et la finition, le texte ne décrit que la scène. Sans elle, la palette et la technique n’ont rien à échantillonner et le rendu part à la dérive.",
    },
    {
      question: "Pourquoi rester en 4:5 alors que d’autres formats existent ?",
      answer: "Le style a été réglé sur ce cadre. En 2:3, en 16:9 ou en 9:16, la composition se recompose et le transfert de style baisse. Les autres formats restent utiles pour une bannière ou une story, mais la série se génère en 4:5, puis se recadre.",
    },
    {
      question: `Le prompt fonctionne-t-il avec un autre modèle que ${IMAGE_MODEL} ?`,
      answer: `Non. La série a été réglée sur ${IMAGE_MODEL} : c’est ce modèle qui rend les formes fermées, les dégradés propres et la palette sans dérive. Ailleurs, les blocs restent lisibles mais le rendu glisse vers le comic, la 3D ou le poster brillant. Si vous changez de modèle, attendez-vous à retoucher la technique et les exclusions.`,
    },
    {
      question: "Que faire si le modèle écrit du texte sur la voiture ?",
      answer: "Ajoutez « no lettering anywhere, plain colour panels only » à la ligne BACKGROUND. La consigne finale « No text, no logo. » reste en place : elle ferme la lecture, elle ne remplace pas la précision du décor.",
    },
    {
      question: "Puis-je réutiliser ces prompts et ces visuels ?",
      answer: "Les prompts sont libres : copiez-les, adaptez-les, changez de sujet. La série est un travail de fan art, sans lien avec l’éditeur du jeu, et les personnes représentées ne cautionnent pas ce travail. Aucune reproduction commerciale sans accord écrit.",
    },
  ],
  cta: {
    line: "Un prompt vous donne une image. Une direction artistique vous donne une série.",
    text: "Cadrage, palette, règles de déclinaison : le même travail sert une campagne, un site ou une identité complète. Parlons de ce que vous voulez produire.",
    primary: "Parler de votre projet",
    secondary: "Voir l’offre IA et automatisations",
  },
};

/** Forme commune aux deux langues : l'anglais doit couvrir exactement le français. */
export type Copy = typeof fr;

const en: Copy = {
  meta: {
    title: "Rockstar GTA VI key art prompts · GPT Image 2.6",
    description:
      "Four Rockstar GTA VI key art prompts ready to copy, tuned for GPT Image 2.6, plus a composer to change subject, framing and format.",
  },
  aeo: {
    question: "How do you write a Rockstar GTA VI key art prompt for GPT Image 2.6?",
    answer:
      "Separate what defines the style from what describes the scene. Five blocks stay locked: style master, palette in hex values, technique described in both positive and negative, exclusions, low-angle camera. Only four lines change: format, framing, subject, background. The prompt opens on the style and closes on “No text, no logo.”, because a model reads the start and the end and loses the middle.",
  },
  faqTitle: "Frequently asked questions",
  sw: {
    label: "Page language",
    fr: "Français",
    en: "English",
  },
  hero: {
    kicker: "Resources · Art direction",
    kickerMore: "Composer",
    badge: "single model",
    titlePre: "The Rockstar ",
    titleAccent: "GTA VI",
    titlePost: " key art and its GPT Image 2.6 prompt, in three clicks.",
    lead: `Four complete prompts are ready to copy, tuned for ${IMAGE_MODEL} and for it alone. A reference image stays mandatory: the base samples it for the palette, the grain and the light.`,
    ctaPrimary: "See the series",
    ctaSecondary: "Build my prompt",
    credit: "Series key art · Chennai, blue hour",
  },
  rules: {
    aria: "Prompt terms of use",
    modelTitle: `One model only: ${IMAGE_MODEL}`,
    modelText:
      "The series was tuned on this model. Anywhere else, the render drifts toward comic or glossy poster.",
    refTitle: "A reference is mandatory",
    refText:
      "Attach the reference as @Image1, and your face photo as @Image2 if you want the likeness carried over. Without it, the prompt has nothing to sample.",
    refAlt: "Reference preview: masked duo in front of a gas station, blue hour.",
    refDl: "Download the reference",
    refMeta: "JPG 2560 × 2560",
    credit:
      "Reference: official GTA VI key art, Rockstar Games. Used here as a style master for a study, with no affiliation to the publisher.",
  },
  serie: {
    num: "01 · The series",
    title: "Four GPT Image 2.6 prompts, ready to copy",
    lead: "American shot, a single reference image. Copy the prompt, attach the reference, generate. All four come out of the same base: that is what makes the series.",
    plate: "Plate",
    copy: "Copy the prompt",
    read: "Read the full prompt",
    note: "These four prompts are American shot, in 4:5. For another framing or another format, go through the composer: it rewrites only the line concerned.",
    roles: {
      ajith: { role: "Driver, pit lane", scene: "Pit lane at dusk, white GT in red and yellow livery" },
      anupama: { role: "Masked duo, Chennai", scene: "Avenue at dusk, Chennai station and lighthouse behind" },
      nayanthara: { role: "Evening gown, pistol", scene: "Flowered rooftop, gopuram in the distance" },
      trisha: { role: "Sari duo, coastal road", scene: "Wet road, Ambassador with the door open" },
    },
  },
  composer: {
    num: "02 · The composer",
    title: "You choose the scene. The style does not move.",
    lead: "Everything happens in your browser: no prompt is sent to or stored on the server. Five blocks are locked, four lines are built from your choices.",
    refStep: "The reference",
    refHint: "@Image1",
    refLead: "Attach this image as @Image1, in the same conversation as the prompt.",
    refNote: "It is what the base samples: palette, grain, light. The prompt only describes the scene.",
    refDl: "Download the reference",
    refAlt: "Series style reference.",
    subjectStep: "The subject",
    subjectHint: "a name is enough",
    nameLabel: "Subject name or description",
    namePlaceholder: "e.g. Ajith Kumar, or your first name",
    faceCheck:
      "My face photo is attached as @Image2. The prompt asks to carry the likeness over.",
    faceNote: "Leave empty for an invented character. Both images stay in the conversation: nothing to upload here.",
    reset: "Reset",
    adjust: "Refine the character",
    adjustHint: "optional",
    traitsLabel: "Face and hair",
    traitsPlaceholder: "short grey hair, trimmed beard",
    outfitLabel: "Outfit",
    outfitPlaceholder: "white race suit with red collar",
    postureLabel: "Prop and posture",
    posturePlaceholder: "helmet under one arm, standing still",
    bgLabel: "Background",
    bgPlaceholder: "pit lane at dusk, car behind",
    adjustFoot: "An empty field disappears with its comma.",
    framingStep: "The framing",
    framingHint: "this is the distance",
    framingNote: "The camera does not move: low angle, ten to fifteen degrees. Only the distance changes.",
    formatStep: "The format",
    formatHint: "the prompt outputs 4:5",
    promptKicker: "Assembled prompt",
    promptCount: "characters",
    promptLock: "locked base",
    copy: "Copy",
    copied: "Copied",
    hint: "Start with a name or a description.",
    show: "Show the prompt",
    hide: "Hide the prompt",
    socleLink: "Locked base: five identical blocks from one prompt to the next.",
    socleLinkCta: "See the ten blocks",
    legendTitle: "What is locked",
    legendFoot: "Only the format, the framing, the subject and the background change.",
    previewAria: "Prompt preview",
    plateKicker: "Key art · preview",
    plateNote: "Composition preview, not the final image. The prompt reads in the left column.",
    plateLabel: "Composition preview",
    emptyName: "Your subject",
    roleFace: "Face: @Image2",
    roleFree: "Free subject",
    emptyScene: "Background to define",
    framings: {
      wide: { label: "Wide shot", short: "Wide" },
      american: { label: "American shot", short: "American" },
      waist: { label: "Waist shot", short: "Waist" },
      close: { label: "Close-up", short: "Close-up" },
      full: { label: "Full-length", short: "Full" },
    },
    formats: {
      "4:5": "4:5 vertical",
      "2:3": "2:3 vertical, poster",
      "16:9": "16:9 horizontal, banner",
      "9:16": "9:16 vertical, story",
    },
    warnings: {
      format: "differs from the square reference: the composition will be rebuilt.",
      close: "Close-up with a busy background: reduce it to two flat shapes, the framing will crush it.",
    },
  },
  socle: {
    num: "03 · The base",
    title: "Ten blocks, one single order",
    intro: "A model reads the start and the end, it loses the middle. Five fixed blocks open the prompt, one final line closes it, only four lines describe the scene.",
    paletteLabel: "Sampled palette",
    copyPalette: "Copy the palette",
    tagLocked: "fixed",
    tagVariable: "variable",
    tagFinal: "final line",
    without: "Without it",
    details: "Read the five fixed blocks and the final line, character for character",
    detailsIntro: "Do not reword these texts. One misplaced comma is enough to slide the render toward poster or comic.",
    blocs: {
      "01": { role: "Says the attached image is a style master, not an inspiration.", casse: "Glossy poster, invented material." },
      "02": { role: "Sets the frame and the pixel count: vertical 4:5, 1024 × 1280.", casse: "Crop after the fact, diluted style." },
      "03": { role: "Six hex values and a hierarchy: two ground tones, two mid tones, one light, one accent.", casse: "Candy pink, neon purple." },
      "04": { role: "Describes the render in positive and negative: closed shapes, controlled gradients, crisp edge on the figure.", casse: "Comic, 3D, photo." },
      "05": { role: "Short blacklist: outlines, cel shading, plastic skin, blurred background.", casse: "Black outlines around the silhouettes." },
      "06": { role: "One single low angle, ten to fifteen degrees, verticals straight.", casse: "Keystone, floating horizon." },
      "07": { role: "The distance and the cut: wide, American, waist, close-up, full-length.", casse: "Full-frame characters, poster effect." },
      "08": { role: "Features, outfit, prop held low, one single gesture.", casse: "Generic pose, smooth face." },
      "09": { role: "Two planes at most, the rest in silhouettes, wet ground carrying the sky.", casse: "Confused set, drowned figure." },
      "10": { role: "Closes the read on the hardest constraint to hold.", casse: "Invented text on the car." },
    },
  },
  gallery: {
    num: "04 · The gallery",
    title: "The contact sheet",
    lead: "Seven key arts in 16:9. Click a visual to download it at full resolution.",
    dl: "Download",
    dlAria: "Download",
    note: "Seven key arts in 16:9, one click to download: desktop wallpaper, mockup, style reference. Free download for personal use. No resale or commercial use without written permission. The visuals are fan art, with no link to the game publisher.",
    metas: {
      ajith: "pit lane",
      anupama: "Chennai avenue",
      nayanthara: "rooftop",
      trishavijay: "coastal road",
      rajini: "Chennai street",
      samantha: "urban beach",
      trisha: "gas station",
    },
  },
  traps: {
    num: "05 · The traps",
    title: "Eight symptoms, eight fixes",
    lead: "They all come back to the same point: asking for a mood instead of describing a construction. For each symptom, the likely cause and the line to add.",
    fix: "Fix",
    items: [
      { symptome: "Black outlines, cel shading", cause: "The model reads “illustration” as “comic”", fix: "Reinforce “never around the figures”" },
      { symptome: "Plastic skin, glossy blend", cause: "The model slides toward 3D or airbrush", fix: "Add “matte skin, hard terminator line”" },
      { symptome: "Candy pink, neon purple", cause: "GTA Miami drift", fix: "The PALETTE hex values, never a colour name alone" },
      { symptome: "Invented text on the car", cause: "The model fills the gap", fix: "“no lettering anywhere, plain colour panels only”" },
      { symptome: "Keystone, leaning verticals", cause: "Camera badly constrained", fix: "“verticals stay vertical, no keystone”" },
      { symptome: "Full-frame character, poster effect", cause: "No framing", fix: "The FRAMING line is mandatory, never empty" },
      { symptome: "Incoherent series", cause: "Base edited between two prompts", fix: "Base locked in the page, not editable" },
      { symptome: "Lost style", cause: "Format differs from the reference", fix: "Stay in 4:5 for the series" },
    ],
  },
  method: {
    num: "06 · The method",
    title: "Four moves, in this order",
    steps: [
      { num: "01", titre: "Attach the reference", texte: "A square 1:1 reference, which the prompt recomposes into 4:5. It is what gives the grain, the light and the finish. The prompt does not replace it, it extends it." },
      { num: "02", titre: "Start from a series prompt", texte: "Copy one of the four complete prompts, generate, compare. You get a base that holds before customising anything." },
      { num: "03", titre: "Change one variable", texte: "One framing, one format, one subject. One line at a time: that is the only way to know what produced the gap." },
      { num: "04", titre: "Decline without breaking", texte: "Keep the base as it is and replace only the subject and the background. Ten visuals later, the series still holds." },
    ],
    note: "For a full campaign, the same principle serves an identity: a grid, a palette, written rules. That is the work of ",
    linkA: "art direction",
    noteB: ". And if AI enters production, ",
    linkB: "the automations",
    noteC: " show how to frame these tools without losing control of the render.",
  },
  faq: [
    {
      question: "Why are the five fixed blocks not editable?",
      answer: "Because the base is what holds a series together. If the palette, the technique or the camera change from one visual to the next, the ten posters stop looking alike. The composer shows them read-only and only lets the format, the framing, the subject and the background vary.",
    },
    {
      question: "Should I attach a reference image?",
      answer: "Yes, and it is not optional. The prompt opens with “@Image1 is the style master”: the attached image gives the grain, the light and the finish, the text only describes the scene. Without it, the palette and the technique have nothing to sample and the render drifts.",
    },
    {
      question: "Why stay in 4:5 when other formats exist?",
      answer: "The style was tuned on that frame. In 2:3, 16:9 or 9:16, the composition recomposes and the style transfer drops. Other formats stay useful for a banner or a story, but the series is generated in 4:5, then cropped.",
    },
    {
      question: `Does the prompt work with a model other than ${IMAGE_MODEL}?`,
      answer: `No. The series was tuned on ${IMAGE_MODEL}: that model is what gives the closed shapes, clean gradients and a palette that holds. Elsewhere, the blocks stay readable but the render slides toward comic, 3D or glossy poster. If you change model, expect to rework the technique and the exclusions.`,
    },
    {
      question: "What if the model writes text on the car?",
      answer: "Add “no lettering anywhere, plain colour panels only” to the BACKGROUND line. The final instruction “No text, no logo.” stays in place: it closes the read, it does not replace the precision of the set.",
    },
    {
      question: "Can I reuse these prompts and visuals?",
      answer: "The prompts are free: copy them, adapt them, change the subject. The series is fan art, with no link to the game publisher, and the people depicted do not endorse this work. No commercial reproduction without written permission.",
    },
  ],
  cta: {
    line: "A prompt gives you an image. An art direction gives you a series.",
    text: "Framing, palette, declination rules: the same work serves a campaign, a website or a complete identity. Let’s talk about what you want to produce.",
    primary: "Talk about your project",
    secondary: "See the AI and automation offer",
  },
};

export const CONTENT: Record<Lang, Copy> = { en, fr };

export const copyFor = (lang: Lang): Copy => CONTENT[lang];

/** Métadonnées et données structurées : anglais par défaut, comme la page. */
export const pageMeta = CONTENT[DEFAULT_LANG].meta;
export const aeo = CONTENT[DEFAULT_LANG].aeo;
export const faqItems = [...CONTENT[DEFAULT_LANG].faq];

/** Version affichée du composeur, pour le fil d'ariane éditorial. */
export const COMPOSER_VERSION = PROMPT_VERSION;
