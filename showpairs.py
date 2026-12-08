import glob, json, sys

f = sorted(glob.glob("/opt/data/profiles/raj/cache/scratch/wt-lcp3/lh/pairs-*.json"))[-1]
d = json.load(open(f))
print(f)
for side in ("A", "B"):
    print(side)
    for r in d[side]:
        print("  ", {k: round(v) for k, v in r.items()})
