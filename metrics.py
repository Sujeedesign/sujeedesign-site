import json, sys

l = json.load(open(sys.argv[1]))
m = l["audits"]["metrics"]["details"]["items"][0]
for k, v in m.items():
    if isinstance(v, (int, float)):
        print(k, round(v, 1))
print("--- audits lcp/largest:", [k for k in l["audits"] if "lcp" in k or "largest" in k])
for k in ("largest-contentful-paint-element", "lcp-breakdown", "lcp-lazy-loaded"):
    if k in l["audits"]:
        print("==", k, json.dumps(l["audits"][k].get("details", {}))[:1200])
