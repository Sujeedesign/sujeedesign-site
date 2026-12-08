#!/bin/bash
# Snapshot d'un build dans un dossier servable de façon indépendante.
set -e
WT=/opt/data/profiles/raj/cache/scratch/wt-lcp3
DEST=$WT/snap/$1
rm -rf "$DEST"
mkdir -p "$DEST"
cp -r "$WT/web/.next" "$DEST/.next"
cp -r "$WT/web/public" "$DEST/public"
cp "$WT/web/package.json" "$DEST/package.json"
cp "$WT/web/next.config.ts" "$DEST/next.config.ts"
ln -s "$WT/web/node_modules" "$DEST/node_modules"
echo "snapshot $1: $(du -sh "$DEST" | cut -f1)"
