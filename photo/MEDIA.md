# Média de la section « Prise de vue »

Deux fichiers, rien d'autre à toucher dans le code :

- `sujee-shoot-poster.jpg` : l'image affichée tant que la vidéo n'est pas là (déjà en place).
- `sujee-shoot.mp4` : la vidéo du déclic (à déposer ici).

Tant que `sujee-shoot.mp4` est absent, la section affiche le poster avec un léger
push-in au scroll. Dès que le fichier est déposé, il prend sa place sans build
supplémentaire (il faut juste redéployer pour qu'il soit publié).

## Spécifications de la vidéo

C'est **le scroll qui pilote la tête de lecture** : la vidéo n'est jamais lue
en temps réel, chaque position de scroll correspond à une image précise. Ça
change deux choses :

1. **Pas de son.** La vidéo est muette par nature, inutile d'exporter une piste
   audio.
2. **Encodage adapté au scrubbing.** Les images doivent être décodables
   indépendamment, sinon Safari et les machines modestes rament (ou sautent des
   images) quand on scrolle.

| Paramètre | Valeur |
|---|---|
| Format | MP4 / H.264, `yuv420p` |
| Résolution | 1920×1080 (ou 1280×720 pour un fichier plus léger) |
| Cadence | 24 ou 25 images/s |
| Durée | 6 à 8 s |
| Keyframe | toutes les 6 images (`-g 6`) ou tout en I-frame |
| Bitrate | 6 à 10 Mb/s, `-movflags +faststart` |
| Cadre | fond noir, sujet centré, aucun bord clair (le cadre se fond dans le noir) |
| Son | aucun |

Commande d'encodage type :

```bash
ffmpeg -i source.mov -an -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -g 6 -crf 20 -movflags +faststart -vf scale=1920:1080 sujee-shoot.mp4
```

Le geste se déroule du début à la fin du scroll : la première image doit être
le point de départ (appareil baissé ou cadrage neutre) et l'image finale le
résultat du déclic. Il n'y a pas de boucle, la dernière image reste affichée.
