import json, sys, statistics, glob, os

def load(path):
    return json.load(open(path))

def show(label, path):
    lhr = load(path)
    a = lhr["audits"]
    m = a["metrics"]["details"]["items"][0]
    bd = a.get("lcp-breakdown", {}).get("details", {}).get("items", [{}])[0] if "lcp-breakdown" in a else {}
    mt = a["mainthread-work-breakdown"]["details"]["items"]
    print(f"--- {label}")
    print("  FCP %.0f  LCPsim %.0f  LCPobs %.0f  TBT %.0f  SI %.0f  mainthread %.0f" % (
        m["observedFirstContentfulPaint"], m["largestContentfulPaint"], m["observedLargestContentfulPaint"],
        m["totalBlockingTime"], m["speedIndex"], m["mainThreadTotal"] if "mainThreadTotal" in m else a["mainthread-work-breakdown"]["numericValue"]))
    if bd:
        print("  lcp phases:", {k: round(v, 1) for k, v in bd.items() if isinstance(v, (int, float)) and k != "url"})
    print("  mainthread:", [(x["groupLabel"], round(x["duration"], 0)) for x in mt])
    # long tasks in trace-ish: bootup
    bu = a["bootup-time"]["details"]["items"]
    print("  bootup top:", [(x["url"].split("/")[-1][:28], round(x["total"], 0)) for x in bu[:5]])
    # network: css + image
    nr = a["network-requests"]["details"]["items"]
    for x in nr:
        u = x["url"]
        if ".css" in u or "webp" in u or ".js" in u and "chunk" in u:
            print("   net %-46s transfer %6d  end %6.0f  priority %s" % (u.split("/")[-1][:46], x.get("transferSize") or 0, x.get("networkEndTime") or 0, x.get("priority", "")))

if __name__ == "__main__":
    show(sys.argv[1], sys.argv[2])
