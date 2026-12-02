// Génère l'image de partage 1200 x 630 de la page key art GTA.
// Source : le key art d'Ajith (2008 x 1130), recadré par sharp sur le centre d'intérêt.
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const src = join(root, "public/assets/keyart/serie-ajith.jpg");
const out = join(root, "public/assets/img/og/prompts-key-art-gta.jpg");

const meta = await sharp(src).metadata();
await sharp(src)
  .resize(1200, 630, { fit: "cover", position: "attention" })
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(out);

const done = await sharp(out).metadata();
console.log(`source ${meta.width}x${meta.height} -> ${out} ${done.width}x${done.height}`);
