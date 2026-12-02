// Contenu éditorial de la page /ressources/prompts-key-art-gta.
// Source : /opt/data/shared/serie-keyart-gta/PROMPTS.md (pack validé, projet CRM 12).

export const masterPrompt = `GTA VI key art. Vertical 4:5. Clean digital illustration, mid-key values, no true black, no blown white.

COMPOSITION: sky band in the top 30 percent. One figure fills the lower 70 percent, cut at mid-thigh, head close to the upper border, waist exactly on the 30 percent line. The figure stands dead centre on the vertical axis of the frame, body square to the viewer, head aligned with the centre line, equal space either side. Background reduced to flat silhouette shapes and one hazy layer, arranged symmetrically around him: the car on the left, the lighthouse and the sun on the right, both at the same distance from the centre.

PERSPECTIVE: one single vanishing point, sitting on the horizon line directly behind the figure's head, on the centre axis. Every ground and architecture line converges on it: the kerb edge on the left, the road edge on the right, the shoreline, the power cables and the two rows of palm trunks. The kerb runs from the bottom left corner toward the centre; the road edge mirrors it from the bottom right; the sea occupies the right of the horizon, its shoreline meeting the horizon exactly. All verticals in the frame stay vertical, with no keystone. The figure stands on the centre line, so the two convergent lines pass behind his shoulders and never cross his body.

SCALE AND GROUNDING: the parked car sits on the same ground plane, its wheel contact line falling on a line that converges with the kerb, and its roof reaching about the figure's shoulder height. The palms and poles recede symmetrically, their spacing tightening and their height shrinking toward the centre. A dark contact shadow sits directly under the figure's feet, hard at the contact point and softening outward; a soft vertical reflection of him runs straight below him on the wet ground, upright and centred, not stretched toward the sun. The sun's reflected column on the water is upright beneath the sun, not across the road.

CAMERA: modest low angle from chest height, tilted up about ten degrees, never from the ground. The camera stays exactly on the centre axis, with no lateral offset and no drift to one side.

LIGHT: low sun behind and to the right. The warm pink rim appears on the right-hand contour only, as one continuous bright edge, with a halo widening behind the head and shoulder. The left-hand contour stays unlit and falls into deep shade, with no rim, no spill and no reflected light on that side. The face is lit by bounce, not frontal light, one deep plane on the far cheek. The rim is consistent with the sun's position in frame.

PALETTE: periwinkle #6665A8, deep violet #524981, lavender #7F73B3, mauve #735270, dusty pink #E09FC0, cream #E6DAD6. Every hue is pushed about twenty percent more vivid than a mid-key illustration: full saturation, high chroma, no grey mixed in, no tint toward pastel, no milky veil, the pink running hot rather than washed.

TECHNIQUE: clean digital illustration, not painting, not comic, not 3D, not photo. Shapes are closed flat regions, each filled with a smooth airbrushed gradient from a lighter to a darker version of the same hue, crisp edge where the shape ends. No brush marks, no canvas, no paper grain, no texture noise. Thin sharp dark lines only in small details such as facial features, seams and metal edges, never around the silhouette. Skin smooth and matte, 3 to 4 values per form, hard boundary between lit plane and shadow plane. Edges razor sharp on the figure and clothing, softened only by haze in the far background.

STAGING: a frozen second before the action, never a pose. Mid-step, gaze off-camera.

BACKGROUND: white Ambassador with the door open on the left, palms and power lines, lighthouse and sun low over the sea on the right, flattened into flat silhouette shapes and one hazy layer.

SCENE: Rajinikanth, silver-grey hair swept back, thick moustache, dark sunglasses, walks toward the viewer on a wet coastal Chennai road at dusk. Black shirt with rolled sleeves, dark trousers, one hand in his pocket, a lit beedi held low in the other. No text, no logo.`;

export const shortPrompt = `Vertical 4:5 key art illustration. Sky in the top 30 percent, one figure centred in the lower 70 percent, cut at mid-thigh, dead centre on the vertical axis. One single vanishing point behind the head, every ground line converging on it, verticals without keystone. Low sun behind and to the right, warm rim on the right contour only, the left side in deep shade. Palette: #6665A8, #524981, #7F73B3, #735270, #E09FC0, #E6DAD6, saturated, no pastel. Flat shapes, short two-step gradients, no outline around the silhouette, no texture. A frozen second before the action, mid-step, gaze off-camera. SCENE: [votre sujet, vêtements, accessoire, décor]. No text, no logo.`;

export const negatives =
  "no text, no logo, no watermark, no comic outline around the silhouette, no paper grain, no 3D render, no photo, no pastel wash.";

/** Palette du prompt, affichée en pastilles sous le bloc à copier. */
export const palette = [
  { hex: "#6665A8", name: "pervenche" },
  { hex: "#524981", name: "violet profond" },
  { hex: "#7F73B3", name: "lavande" },
  { hex: "#735270", name: "mauve" },
  { hex: "#E09FC0", name: "rose poudré" },
  { hex: "#E6DAD6", name: "crème" },
];

export type Block = {
  name: string;
  locks: string;
  breaks: string;
};

/** Les sept blocs du prompt et ce qu'ils verrouillent. */
export const blocks: Block[] = [
  {
    name: "COMPOSITION",
    locks: "30 % de ciel, figure centrée, coupe aux cuisses, taille sur la ligne des 30 %",
    breaks: "Sujet flottant au milieu d'un décor, affiche générique",
  },
  {
    name: "PERSPECTIVE",
    locks: "Un point de fuite unique nommé, lignes de sol détaillées, verticales sans keystone",
    breaks: "Fuyantes approximatives, arrière-plan mou",
  },
  {
    name: "SCALE AND GROUNDING",
    locks: "Contact au sol, ombre portée, reflet vertical sous la figure",
    breaks: "Personnage collé sur le décor comme un collage",
  },
  {
    name: "CAMERA",
    locks: "Angle bas depuis la poitrine, sur l'axe central, sans dérive latérale",
    breaks: "Contre-plongée écrasante ou cadrage qui penche",
  },
  {
    name: "LIGHT",
    locks: "Rim sur le seul contour droit, côté gauche en ombre profonde, visage en rebond",
    breaks: "Éclairage des deux côtés, image plate et sans volume",
  },
  {
    name: "PALETTE",
    locks: "Six codes hex, saturation poussée, aucun gris mélangé",
    breaks: "Dérive néon ou pastel, couleur qui ne tient pas d'un visuel à l'autre",
  },
  {
    name: "TECHNIQUE",
    locks: "Aplats fermés, dégradés courts, pas de contour autour de la silhouette",
    breaks: "Comic à gros traits ou airbrush flou",
  },
];

export type Scene = { n: number; name: string; text: string };

/** Une ligne SCENE par visuel : c'est la seule partie qui change. */
export const scenes: Scene[] = [
  {
    n: 1,
    name: "Rajinikanth",
    text: "Rajinikanth, silver-grey hair swept back, thick moustache, dark sunglasses, walks toward the viewer on a wet coastal Chennai road at dusk. Black shirt with rolled sleeves, dark trousers, one hand in his pocket, a lit beedi held low in the other. No text, no logo.",
  },
  {
    n: 2,
    name: "Ajith Kumar",
    text: "Ajith Kumar, salt-and-pepper hair cropped short, short grey beard, dark aviator sunglasses, walks toward the viewer, black leather jacket over a black t-shirt, dark jeans, steel watch, one hand in his pocket, a black helmet held low in the other. No text, no logo.",
  },
  {
    n: 3,
    name: "Kamal Haasan",
    text: "Kamal Haasan, grey hair combed back, trimmed grey moustache, no sunglasses, walks toward the viewer, cream linen shirt with the sleeves folded, dark trousers, sandals, a folded newspaper held low in one hand, the other opened mid-gesture. No text, no logo.",
  },
  {
    n: 4,
    name: "Vijay",
    text: "Vijay, short black hair, clean shave, black sunglasses hooked on the shirt collar, walks toward the viewer, dark grey polo shirt, dark jeans, white sneakers, both hands in his pockets, chin slightly raised. No text, no logo.",
  },
  {
    n: 5,
    name: "Suriya",
    text: "Suriya, close-cropped hair, light stubble, walks toward the viewer, black cotton kurta with a mandarin collar, dark trousers, a silver ring, one hand adjusting the opposite cuff. No text, no logo.",
  },
  {
    n: 6,
    name: "Vikram",
    text: "Vikram, long hair tied back, full beard, walks toward the viewer, olive field jacket over a grey t-shirt, dark cargo trousers, a worn leather satchel on one shoulder, one hand on the strap. No text, no logo.",
  },
  {
    n: 7,
    name: "Dhanush",
    text: "Dhanush, short wavy hair, thin moustache, rimless glasses, walks toward the viewer, checked cotton shirt with rolled sleeves, dark trousers, a steel tiffin box held low in one hand. No text, no logo.",
  },
  {
    n: 8,
    name: "Sivakarthikeyan",
    text: "Sivakarthikeyan, short curly hair, clean shave, walks toward the viewer, faded denim jacket over a white t-shirt, dark trousers, headphones around his neck, one hand holding the earcup. No text, no logo.",
  },
  {
    n: 9,
    name: "Trisha",
    text: "Trisha, long dark hair half-tied, no sunglasses, walks toward the viewer, dusty pink cotton saree with a narrow border, jasmine in her hair, a phone held low in one hand, the other hand lifting the pallu. No text, no logo.",
  },
  {
    n: 10,
    name: "Nayanthara",
    text: "Nayanthara, hair pulled back in a low knot, no sunglasses, walks toward the viewer, black shirt dress with a fabric belt, flat sandals, dark sunglasses held low between two fingers. No text, no logo.",
  },
];

export type VariableRow = {
  variable: string;
  line: string;
  example: string;
  keep: string;
};

/** Table des variables : quoi changer, quoi préserver. */
export const variables: VariableRow[] = [
  {
    variable: "Le sujet",
    line: "SCENE",
    example: "un acteur, une actrice, un persona de marque",
    keep: "COMPOSITION et PERSPECTIVE",
  },
  {
    variable: "La ville",
    line: "BACKGROUND, plus le trottoir, le bord de route et le rivage dans PERSPECTIVE",
    example: "quartier des filatures à Mumbai, rue de temple à Madurai",
    keep: "LIGHT et PALETTE",
  },
  {
    variable: "Le véhicule",
    line: "BACKGROUND",
    example: "Premier Padmini blanche, Royal Enfield noire, auto-rickshaw jaune",
    keep: "SCALE AND GROUNDING",
  },
  {
    variable: "L'heure",
    line: "LIGHT et BACKGROUND",
    example: "soleil bas devant, à gauche, à l'aube",
    keep: "l'ordre des blocs",
  },
  {
    variable: "La palette",
    line: "PALETTE, les six hex",
    example: "les six couleurs de votre charte, du plus clair au plus sombre",
    keep: "le ratio clair/foncé et la saturation",
  },
  {
    variable: "L'époque",
    line: "SCENE et BACKGROUND",
    example: "Madras années 1970, Bombay années 1990",
    keep: "TECHNIQUE",
  },
  {
    variable: "Le format",
    line: "la première ligne",
    example: "9:16 vertical, avec 25 % de ciel et 75 % de figure",
    keep: "le point de fuite unique",
  },
];

export type Mistake = { title: string; symptom: string; fix: string };

export const mistakes: Mistake[] = [
  {
    title: "Empiler des adjectifs",
    symptom:
      "« Cinematic, epic, masterpiece, 8k » : l'image est jolie, sans construction. Le sujet flotte au milieu du décor et le cadrage change à chaque essai.",
    fix: "Donner une grille mesurable : ciel sur 30 %, figure centrée sur 70 %, coupe aux cuisses. Un modèle suit des proportions, pas des intentions.",
  },
  {
    title: "Oublier le point de fuite",
    symptom:
      "Les lignes du sol et des bâtiments partent dans tous les sens. L'œil ne sait pas où regarder et l'image paraît bricolée.",
    fix: "Nommer un seul point de fuite, sa position exacte, et lister les lignes qui doivent y converger : trottoir, bord de route, rivage, câbles, rangées de palmiers.",
  },
  {
    title: "Éclairer les deux contours",
    symptom:
      "La silhouette brille à gauche et à droite. L'image est plate, sans volume, avec un air de sticker.",
    fix: "Décrire un seul côté éclairé et écrire explicitement que l'autre reste en ombre, sans rim, sans spill, sans lumière réfléchie.",
  },
  {
    title: "Nommer les couleurs en mots",
    symptom:
      "« Rose et bleu pastel » dérive vers le néon ou vers le lavé, et la série n'est plus cohérente d'un visuel à l'autre.",
    fix: "Donner des codes hexadécimaux et une consigne de saturation. Six valeurs suffisent : cinq teintes et un clair.",
  },
  {
    title: "Demander « comic » ou « painting »",
    symptom:
      "Le modèle ajoute des contours noirs épais ou un grain de toile. Le rendu part en illustration de BD.",
    fix: "Décrire la technique en positif et en négatif : aplats fermés, dégradés courts, aucun contour autour de la silhouette.",
  },
  {
    title: "Changer le format de référence",
    symptom:
      "Généré en 2:3 ou en 16:9, le style ne tient plus : le cadrage se déséquilibre et la lumière change de place.",
    fix: "Rester en 4:5 à la génération. Pour un autre format, recadrer ensuite plutôt que régénérer autrement.",
  },
];

/** Réglages et pièges de génération, repris du pack validé. */
export const tips = [
  "Modèle validé : GPT Image 2.6 Sunburst, qualité High, 4:5 (1024 × 1280).",
  "Pas d'image de référence : elle pousse Nano Banana vers le comic à contours noirs.",
  "Compter 4 à 8 essais par affiche, une variable par essai.",
  "Si la matière s'affadit : remplacer « smooth airbrushed gradient » par « short two-step gradient ».",
  "Si l'image tire vers le pastel : ajouter « shadows deep and saturated, never grey ».",
  "Ne jamais descendre sous 4:5 à la génération : le transfert de style chute en 2:3.",
];
