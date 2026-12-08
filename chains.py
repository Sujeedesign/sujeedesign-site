import json, sys

lhr = json.load(open(sys.argv[1]))
a = lhr["audits"]

for key in ("critical-request-chains", "render-blocking-resources", "font-display", "network-server-latency",
            "network-rtt", "uses-rel-preload", "uses-rel-preconnect", "prioritize-lcp-image", "lcp-lazy-loaded",
            "third-party-summary", "unused-css-rules", "unused-javascript", "dom-size", "long-tasks"):
    au = a.get(key)
    if not au:
        continue
    print("==", key, "|", au.get("displayValue"), "| score", au.get("score"))
    d = au.get("details", {})
    if key == "critical-request-chains":
        chains = d.get("chains", {})
        def walk(node, depth, lines):
            for req in node.get("children", {}).values():
                r = req["request"]
                lines.append("  " * depth + f"{r['url'][-60:]}  start {r.get('startTime',0)*1000:.0f} end {r.get('endTime',0)*1000:.0f} type {r.get('resourceType')}")
                walk(req, depth + 1, lines)
        for k, chain in chains.items():
            print("  chain", k)
            lines = []
            for req in chain.get("children", {}).values():
                r = req["request"]
                lines.append(f"  {r['url'][-60:]}  end {r.get('endTime',0)*1000:.0f}")
                walk(req, 2, lines)
            print("\n".join(lines[:20]))
    else:
        for it in (d.get("items") or [])[:8]:
            print("  ", json.dumps(it)[:220])
