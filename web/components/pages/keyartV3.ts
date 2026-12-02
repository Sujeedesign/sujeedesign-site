// Socle et données du composeur key art v3.
// Les textes des blocs fixes sont copiés au caractère près depuis la
// spécification GTA_VI_PROMPT_SYSTEM.md (v3, 29 novembre 2026).
// Ne pas reformuler : c'est ce qui garantit qu'une série tient ensemble.

export const PROMPT_VERSION = "v3";

/** Générateur de la série. Nom vérifié côté OpenAI : GPT-Image-2.6 (Flare / Sunburst). */
export const IMAGE_MODEL = "GPT Image 2.6";

/** Le socle échantillonne l'image jointe : sans référence, rien ne tient. */
export const REFERENCE_RULE =
  "Joignez la référence en @Image1, et votre photo de visage en @Image2 si vous voulez que la ressemblance soit reprise.";

export const STYLE =
  "@Image1 is the style master, not inspiration. Paint a new plate in the same hand, same finish, same grain, same light logic.";

/** Ajouté au SUJET quand une photo de visage est jointe en @Image2. */
export const FACE_REFERENCE =
  "@Image2 is the face reference: keep the likeness, bone structure and skin tone, everything else follows @Image1.";

export const PALETTE_BLOCK =
  "PALETTE (sample the reference, do not invent): periwinkle #6665A8, deep violet #524981, lavender #7F73B3, mauve #735270, dusty pink #E09FC0, cream #E6DAD6. Mid-key, dirty saturation. No true black, no blown white. Deep periwinkle and violet carry the field, mauve and dusty pink the mid tones, cream only as light, one single hot accent per image and everything else desaturated.";

export const TECHNIQUE =
  "TECHNIQUE: clean digital illustration, not painting, not comic, not 3D, not photo. Shapes are closed flat regions, each filled with a smooth airbrushed gradient from a lighter to a darker version of the same hue, crisp edge where the shape ends. No brush marks, no canvas, no paper grain, no texture noise. Thin sharp dark lines only on eyes, lips, nostrils, fingers, seams, gun edges and jewelry, never around the figures. Skin smooth and matte, 3 to 4 values per form, hard boundary between lit plane and shadow plane.";

export const EXCLUSIONS =
  "NO: black ink outlines, cel shading, flat fills, airbrushed plastic skin, blurred background, candy pink, neon purple.";

export const CAMERA =
  "CAMERA: low angle only. The lens sits below the figure's eye line, tilted up ten to fifteen degrees. The horizon sits low, verticals stay vertical, no keystone.";

export const FINAL_LINE = "No text, no logo.";

/** Les cinq blocs verrouillés, dans l'ordre où la page les montre. */
export const LOCKED_BLOCKS = [
  {
    key: "style",
    label: "Style master",
    role: "L'image jointe est un maître de style, pas une inspiration. C'est la phrase qui empêche le glissement vers le poster glossy.",
    text: STYLE,
  },
  {
    key: "palette",
    label: "Palette",
    role: "Les hex empêchent la dérive rose bonbon et violet néon. Un seul accent saturé, le reste se tait.",
    text: PALETTE_BLOCK,
  },
  {
    key: "technique",
    label: "Technique",
    role: "Le rendu décrit en positif et en négatif. « closed flat regions » et « never around the figures » font l'essentiel du travail.",
    text: TECHNIQUE,
  },
  {
    key: "exclusions",
    label: "Exclusions",
    role: "La liste noire, courte et concrète. Chaque mot ajouté ici dilue les autres.",
    text: EXCLUSIONS,
  },
  {
    key: "camera",
    label: "Caméra",
    role: "Contre-plongée unique, verticales droites. « low angle only » évite que le modèle mixe les deux angles.",
    text: CAMERA,
  },
] as const;

export type FramingKey = "wide" | "american" | "waist" | "close" | "full";

export const FRAMINGS: {
  key: FramingKey;
  label: string;
  short: string;
  distance: string;
  text: string;
}[] = [
  {
    key: "wide",
    label: "Plan large",
    short: "Large",
    distance: "8 m",
    text: "FRAMING: wide shot, camera eight metres back, the full figure with ground around it, the figure about a third of the frame height, background readable.",
  },
  {
    key: "american",
    label: "Plan américain",
    short: "Américain",
    distance: "4 m",
    text: "FRAMING: medium shot, camera four metres back, the figure fills seventy percent of the frame height, cut at mid-thigh, no feet.",
  },
  {
    key: "waist",
    label: "Plan taille",
    short: "Taille",
    distance: "3 m",
    text: "FRAMING: waist shot, camera three metres back, cut at the waist, both hands in frame.",
  },
  {
    key: "close",
    label: "Gros plan",
    short: "Gros plan",
    distance: "1,5 m",
    text: "FRAMING: close-up, camera a metre and a half back at chest height, head and shoulders fill the frame, cut at the collarbone and the top of the hair, background reduced to two flat shapes.",
  },
  {
    key: "full",
    label: "Plan pied",
    short: "Pied",
    distance: "6 m",
    text: "FRAMING: full-length, camera six metres back at knee height, feet on the ground line, the figure framed from sole to hair, no crop.",
  },
];

export type FormatKey = "4:5" | "2:3" | "16:9" | "9:16";

export const FORMATS: {
  key: FormatKey;
  label: string;
  short: string;
  text: string;
  ratio: number;
}[] = [
  {
    key: "4:5",
    label: "4:5 vertical",
    short: "4:5",
    text: "FORMAT: vertical 4:5, 1024 x 1280.",
    ratio: 4 / 5,
  },
  {
    key: "2:3",
    label: "2:3 vertical, affiche",
    short: "2:3",
    text: "FORMAT: vertical 2:3, 1024 x 1536.",
    ratio: 2 / 3,
  },
  {
    key: "16:9",
    label: "16:9 horizontal, bannière",
    short: "16:9",
    text: "FORMAT: horizontal 16:9, 1536 x 864.",
    ratio: 16 / 9,
  },
  {
    key: "9:16",
    label: "9:16 vertical, story",
    short: "9:16",
    text: "FORMAT: vertical 9:16, 864 x 1536.",
    ratio: 9 / 16,
  },
];

export const DEFAULT_FRAMING: FramingKey = "american";
export const DEFAULT_FORMAT: FormatKey = "4:5";

export type Actor = {
  id: string;
  nom: string;
  role: string;
  scene: string;
  traits: string;
  outfit: string;
  posture: string;
  background: string;
  subject: string;
  accent: string;
  silhouette: "driver" | "rickshaw" | "gown" | "neutral";
  /** Key art final de la série, servi par la page. */
  image: string;
};

export const ACTORS: Actor[] = [
  {
    id: "ajith",
    nom: "Ajith Kumar",
    role: "Pilote, voie des stands",
    scene: "Pit lane au crépuscule, GT blanche à livrée rouge et jaune",
    traits: "Ajith Kumar, short silver-grey hair swept back, trimmed grey beard and moustache",
    outfit:
      "white race suit with a red stand collar, red cuffs and red-and-yellow chevrons down the sides of the legs, white driving gloves, a steel chronograph on his left wrist",
    posture:
      "white full-face helmet with a pink mirrored visor held against his right hip, left hand on his hip, elbows out, chin raised, legs apart, gaze off-camera",
    background:
      "The pit lane of a modern circuit at dusk, grey garage doors and a glass balcony on the left, a low white GT car with red and yellow livery and a tall rear wing behind him, empty grandstands and light towers flattened to silhouettes, asphalt carrying the sky.",
    subject: "Ajith Kumar, short silver-grey hair swept back, trimmed grey beard and moustache, white race suit with a red stand collar, red cuffs and red-and-yellow chevrons down the sides of the legs, white driving gloves, a steel chronograph on his left wrist, white full-face helmet with a pink mirrored visor held against his right hip, left hand on his hip, elbows out, chin raised, legs apart, gaze off-camera.",
    accent: "#E09FC0",
    silhouette: "driver",
    image: "/assets/keyart/serie-ajith.webp",
  },
  {
    id: "anupama",
    nom: "Anupama Druv",
    role: "Duo masqué, Chennai",
    scene: "Avenue au crépuscule, gare de Chennai et phare en fond",
    traits: "Anupama Druv, long voluminous brown curls, red paisley bandana over the lower face, gold hoop earrings and a gold bracelet, beside a man with short brown hair and a dark navy bandana over his nose",
    outfit: "her fitted white cap-sleeve crop tee and frayed light denim shorts, his oversized grey-blue tee printed with a temple and beige trousers, black watch",
    posture: "the two walking at the lens, her right hand on her hip holding a black pistol pointed down, her head turned back over her left shoulder, his hands up at his bandana",
    background:
      "A wide Chennai avenue at dusk, the red Indo-Saracenic facade and central tower of the railway terminus on the left, blue buses, yellow-and-black taxis and auto-rickshaws flattened to silhouettes, palms and street lamps, a red-and-white lighthouse and a busy beach promenade on the right, a contrail across a magenta sky.",
    subject: "Anupama Druv, long voluminous brown curls, red paisley bandana over the lower face, gold hoop earrings and a gold bracelet, beside a man with short brown hair and a dark navy bandana over his nose, her fitted white cap-sleeve crop tee and frayed light denim shorts, his oversized grey-blue tee printed with a temple and beige trousers, black watch, the two walking at the lens, her right hand on her hip holding a black pistol pointed down, her head turned back over her left shoulder, his hands up at his bandana.",
    accent: "#735270",
    silhouette: "neutral",
    image: "/assets/keyart/serie-anupama.webp",
  },
  {
    id: "nayanthara",
    nom: "Nayanthara",
    role: "Robe de soirée, pistolet",
    scene: "Rooftop fleuri, gopuram au loin",
    traits: "Nayanthara, dark brown hair swept back into a loose half-up knot, full curls over her left shoulder, small bindi, long diamond drop earrings",
    outfit: "black satin evening gown with a draped cowl neck, thin straps and a high slit on the right thigh, diamond bracelet, large ring",
    posture:
      "slim black pistol held down in her right hand, shoulders back, one leg forward, gaze off-camera",
    background:
      "A luxury rooftop terrace at dusk, white pillars and magenta bougainvillea cascading on the left, glass bay windows and a grey outdoor sofa, a south Indian gopuram tower rising over white houses and palms on the right, the city flattened to silhouettes.",
    subject: "Nayanthara, dark brown hair swept back into a loose half-up knot, full curls over her left shoulder, small bindi, long diamond drop earrings, black satin evening gown with a draped cowl neck, thin straps and a high slit on the right thigh, diamond bracelet, large ring, slim black pistol held down in her right hand, shoulders back, one leg forward, gaze off-camera.",
    accent: "#E6DAD6",
    silhouette: "gown",
    image: "/assets/keyart/serie-nayanthara.webp",
  },
  {
    id: "trisha",
    nom: "Trisha & Vijay",
    role: "Duo en sari, route côtière",
    scene: "Route mouillée, Ambassador portière ouverte",
    traits: "Trisha, fine features, small bindi, gold earrings and bracelet, brown hair swept into a loose wind-blown chignon, beside Vijay in black aviator sunglasses and light stubble",
    outfit: "her magenta sari with a wide gold border over a black cap-sleeve blouse, his open-collar black shirt with sleeves rolled to the elbow, beige chinos, steel watch",
    posture: "the two striding at the lens, her black pistol held low in her right hand, her left hand lifting the sari, her head turned to her left",
    background:
      "A wet coastal road at sunset, a white Ambassador with its driver door wide open behind them, a brutalist apartment block and power lines on the left, the ocean, a red-and-white lighthouse on a rocky jetty and palms on the right, sun on the horizon, puddles carrying the sky.",
    subject: "Trisha, fine features, small bindi, gold earrings and bracelet, brown hair swept into a loose wind-blown chignon, beside Vijay in black aviator sunglasses and light stubble, her magenta sari with a wide gold border over a black cap-sleeve blouse, his open-collar black shirt with sleeves rolled to the elbow, beige chinos, steel watch, the two striding at the lens, her black pistol held low in her right hand, her left hand lifting the sari, her head turned to her left.",
    accent: "#E09FC0",
    silhouette: "neutral",
    image: "/assets/keyart/serie-trishavijay.webp",
  },
];


/** Nettoie un fragment : pas d'espace avant virgule, pas de virgule orpheline. */
function cleanFragment(value: string): string {
  return value
    .replace(/\s+/g, " ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/^[,\s]+|[,\s]+$/g, "")
    .trim();
}

/**
 * Assemble SUBJECT depuis les quatre gabarits. Un champ vide disparaît avec sa
 * virgule : aucun « , , » ne doit sortir.
 */
export function buildSubject(parts: {
  traits: string;
  outfit: string;
  posture: string;
}): string {
  const morceaux = [parts.traits, parts.outfit, parts.posture]
    .map(cleanFragment)
    .filter(Boolean);
  if (morceaux.length === 0) return "";
  return `${morceaux.join(", ")}.`;
}

/**
 * Compose SUBJECT depuis les quatre champs du composeur : nom, traits, tenue,
 * accessoire/posture. Le nom n'écrase plus les traits, il les précède.
 */
export function buildSubjectFromDraft(parts: {
  nom: string;
  traits: string;
  outfit: string;
  posture: string;
}): string {
  const nom = cleanFragment(parts.nom);
  const traits = cleanFragment(parts.traits);
  return buildSubject({
    traits: [nom, traits].filter(Boolean).join(", "),
    outfit: parts.outfit,
    posture: parts.posture,
  });
}

export type ActorDraft = {
  nom: string;
  faceRef: boolean;
  traits: string;
  outfit: string;
  posture: string;
  background: string;
};

/**
 * Brouillon de départ du composeur : le premier acteur de la série. Ses traits
 * commencent par son nom dans les données ; on le retire ici pour que
 * buildSubjectFromDraft ne l'écrive pas deux fois.
 */
export function actorDraft(actor: Actor): ActorDraft {
  const nom = cleanFragment(actor.nom);
  let traits = cleanFragment(actor.traits);
  if (nom && traits.startsWith(`${nom},`)) {
    traits = cleanFragment(traits.slice(nom.length + 1));
  } else if (traits === nom) {
    traits = "";
  }
  return {
    nom,
    faceRef: false,
    traits,
    outfit: actor.outfit,
    posture: actor.posture,
    background: actor.background,
  };
}

export function buildBackground(value: string): string {
  const fond = cleanFragment(value);
  if (!fond) return "";
  return /[.!?]$/.test(fond) ? fond : `${fond}.`;
}

export type PromptInput = {
  format: FormatKey;
  framing: FramingKey;
  subject: string;
  background: string;
  /** Photo de visage jointe en @Image2 : le sujet reprend la ressemblance. */
  faceRef?: boolean;
};

/** Ordre verrouillé : le style ouvre, la contrainte finale ferme. */
export function buildPrompt({
  format,
  framing,
  subject,
  background,
  faceRef = false,
}: PromptInput): string {
  const formatLigne =
    FORMATS.find((f) => f.key === format)?.text ??
    "FORMAT: vertical 4:5, 1024 x 1280.";
  const framingLigne =
    FRAMINGS.find((f) => f.key === framing)?.text ??
    "FRAMING: medium shot, camera four metres back, the figure fills seventy percent of the frame height, cut at mid-thigh, no feet.";
  const sujet = cleanFragment(faceRef ? `${FACE_REFERENCE} ${subject}` : subject);
  const fond = cleanFragment(background);

  const blocs = [
    STYLE,
    formatLigne,
    PALETTE_BLOCK,
    TECHNIQUE,
    EXCLUSIONS,
    CAMERA,
    framingLigne,
    sujet ? `SUBJECT: ${sujet}` : "",
    fond ? `BACKGROUND: ${fond}` : "",
    FINAL_LINE,
  ].filter(Boolean);

  return `${blocs.join("\n\n")}\n`;
}

/** Compte les plans d'un arrière-plan : virgules + 1, plafonné à 6. */
export function backgroundPlanes(value: string): number {
  const propre = cleanFragment(value);
  if (!propre) return 0;
  return Math.min(6, propre.split(",").length);
}

export type Avertissement = {
  id: string;
  ton: "info" | "attention";
  texte: string;
};

export function warningsFor(input: PromptInput): Avertissement[] {
  const list: Avertissement[] = [];
  const format = FORMATS.find((f) => f.key === input.format);

  if (input.format !== DEFAULT_FORMAT) {
    list.push({
      id: "format",
      ton: "info",
      texte: `${input.format} diffère de la référence carrée : la composition sera recomposée.`,
    });
  }
  if (input.framing === "close" && backgroundPlanes(input.background) > 2) {
    list.push({
      id: "close",
      ton: "attention",
      texte:
        "Gros plan avec un arrière-plan chargé : réduisez-le à deux formes plates, le cadrage va l'écraser.",
    });
  }
  return list;
}

const FORMAT_45 = FORMATS[0] as (typeof FORMATS)[number];
const FRAMING_AMERICAN = FRAMINGS[1] as (typeof FRAMINGS)[number];

export const FORMAT_BY_KEY = (key: FormatKey): (typeof FORMATS)[number] =>
  FORMATS.find((f) => f.key === key) ?? FORMAT_45;
export const FRAMING_BY_KEY = (key: FramingKey): (typeof FRAMINGS)[number] =>
  FRAMINGS.find((f) => f.key === key) ?? FRAMING_AMERICAN;
