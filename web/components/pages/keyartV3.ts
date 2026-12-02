// Socle et données du composeur key art v3.
// Les textes des blocs fixes sont copiés au caractère près depuis la
// spécification GTA_VI_PROMPT_SYSTEM.md (v3, 29 novembre 2026).
// Ne pas reformuler : c'est ce qui garantit qu'une série tient ensemble.

export const PROMPT_VERSION = "v3";

/** Modèle avec lequel la série a été réglée. Un seul, les autres dérivent. */
export const IMAGE_MODEL = "GPT 2.6";

/** Le socle échantillonne l'image jointe : sans référence, rien ne tient. */
export const REFERENCE_RULE =
  "Joignez votre planche de référence en Image 1, dans la même conversation que le prompt.";

export const STYLE =
  "Image 1 is the style master, not inspiration. Paint a new plate in the same hand, same finish, same grain, same light logic.";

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
};

export const ACTORS: Actor[] = [
  {
    id: "ajith",
    nom: "Ajith Kumar",
    role: "Pilote, écurie Ajith Kumar Racing",
    scene: "Porsche 911 GT3 Cup, pit straight au crépuscule",
    traits: "Ajith Kumar, short silver-grey hair, trimmed grey beard",
    outfit:
      "white team race suit with red collar and red-and-yellow chevrons down the legs",
    posture: "white helmet under one arm, standing still",
    background:
      "His Porsche 911 GT3 Cup on the pit straight at dusk, angular red, white and yellow livery, tall rear wing, pit wall and empty grandstand flattened to silhouettes, wet asphalt carrying the sky.",
    subject:
      "Ajith Kumar, short silver-grey hair, trimmed grey beard, white team race suit with red collar and red-and-yellow chevrons down the legs, white helmet under one arm, standing still.",
    accent: "#E09FC0",
    silhouette: "driver",
  },
  {
    id: "rajini",
    nom: "Rajinikanth",
    role: "Chauffeur de tuk-tuk",
    scene: "Auto-rickshaw, rue mouillée de Chennai",
    traits: "Rajinikanth, silver-grey hair swept back, thick moustache",
    outfit: "pale khaki shirt with rolled sleeves, dark cotton lungi, towel over one shoulder",
    posture: "AK47 held low along his thigh, muzzle down, standing still",
    background:
      "A green-and-yellow auto-rickshaw behind him, door open, meter lamp lit, wet Chennai street, palms, power lines and a tea stall flattened to silhouettes.",
    subject:
      "Rajinikanth, silver-grey hair swept back, thick moustache, pale khaki shirt with rolled sleeves, dark cotton lungi, towel over one shoulder, AK47 held low along his thigh, muzzle down, standing still.",
    accent: "#7F73B3",
    silhouette: "rickshaw",
  },
  {
    id: "nayanthara",
    nom: "Nayanthara",
    role: "Robe de soirée, pistolet",
    scene: "Rooftop de Chennai, Ambassador portière ouverte",
    traits: "Nayanthara, hair in a low bun, small red bindi",
    outfit: "black satin evening gown with a high slit",
    posture: "slim black pistol held low along her thigh, mid-step, gaze off-camera",
    background:
      "A Chennai rooftop terrace at dusk, low parapet, the city and palms flattened to silhouettes below, a white Ambassador at the kerb with its door open, wet concrete carrying the sky.",
    subject:
      "Nayanthara, hair in a low bun, small red bindi, black satin evening gown with a high slit, slim black pistol held low along her thigh, mid-step, gaze off-camera.",
    accent: "#E6DAD6",
    silhouette: "gown",
  },
];

export const CUSTOM_ID = "custom";

export const emptyCustomActor = (): Actor => ({
  id: CUSTOM_ID,
  nom: "Votre acteur",
  role: "Acteur personnalisé",
  scene: "Décor à définir",
  traits: "",
  outfit: "",
  posture: "",
  background: "",
  subject: "",
  accent: "#E09FC0",
  silhouette: "driver",
});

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
};

/** Ordre verrouillé : le style ouvre, la contrainte finale ferme. */
export function buildPrompt({
  format,
  framing,
  subject,
  background,
}: PromptInput): string {
  const formatLigne =
    FORMATS.find((f) => f.key === format)?.text ??
    "FORMAT: vertical 4:5, 1024 x 1280.";
  const framingLigne =
    FRAMINGS.find((f) => f.key === framing)?.text ??
    "FRAMING: medium shot, camera four metres back, the figure fills seventy percent of the frame height, cut at mid-thigh, no feet.";
  const sujet = cleanFragment(subject);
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
      texte: `Format ${input.format} : différent de la référence ${format ? "4:5" : ""}, la composition sera recomposée et le transfert de style baisse.`,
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
