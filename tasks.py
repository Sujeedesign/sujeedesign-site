import json, sys
from collections import defaultdict

trace_path = sys.argv[1]
lhr_path = sys.argv[2]

data = json.load(open(trace_path))
ev = data["traceEvents"] if isinstance(data, dict) else data
lhr = json.load(open(lhr_path))
m = lhr["audits"]["metrics"]["details"]["items"][0]
t0 = m["observedNavigationStartTs"]
tend = m["observedTraceEndTs"]

# thread principal du renderer : celui qui porte les UpdateLayoutTree
by_thread = defaultdict(int)
for e in ev:
    if e.get("name") == "UpdateLayoutTree":
        by_thread[(e["pid"], e["tid"])] += 1
main = max(by_thread, key=by_thread.get) if by_thread else None
print("main thread:", main, "style recalc events:", by_thread.get(main))

# tâches de premier niveau de ce thread
tasks = [e for e in ev if (e.get("pid"), e.get("tid")) == main and e.get("ph") == "X" and e.get("name") in ("RunTask", "ThreadControllerImpl::RunTask", "Task")]
tasks.sort(key=lambda e: e["ts"])

def children(task):
    """événements X imbriqués dans la tâche, regroupés par nom (profondeur 1)."""
    s, en = task["ts"], task["ts"] + task.get("dur", 0)
    out = defaultdict(float)
    for e in nested:
        if e["ts"] >= s and e["ts"] + e.get("dur", 0) <= en + 1:
            out[e["name"]] += e.get("dur", 0) / 1000.0
    return out

nested = [e for e in ev if (e.get("pid"), e.get("tid")) == main and e.get("ph") == "X" and e is not None]

print(f"{'début':>8} {'dur':>7}  contenu principal")
prev_end = t0
for t in tasks:
    ts = t["ts"]
    if ts < t0 or ts > tend:
        continue
    dur = t.get("dur", 0) / 1000.0
    if dur < 8:
        continue
    gap = (ts - prev_end) / 1000.0
    kids = sorted(children(t).items(), key=lambda kv: -kv[1])[:4]
    kids = ", ".join(f"{k} {v:.0f}" for k, v in kids if v >= 3)
    print(f"{(ts - t0) / 1000:8.0f} {dur:7.1f}  +{gap:.0f}ms  {kids}")
    prev_end = max(prev_end, ts + t.get("dur", 0))

print()
print("LCP observé:", round(m["observedLargestContentfulPaint"]), "ms | last visual change:", round(m["observedLastVisualChange"]), "ms")
