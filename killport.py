import glob, os, signal, sys

want = sys.argv[1] if len(sys.argv) > 1 else "next start -p 3105"
for p in glob.glob("/proc/[0-9]*/cmdline"):
    try:
        s = b" ".join(open(p, "rb").read().split(b"\0")).decode("utf8", "ignore")
    except Exception:
        continue
    if want in s:
        pid = int(p.split("/")[2])
        if pid != os.getpid():
            print("kill", pid, s[:90])
            try:
                os.kill(pid, signal.SIGTERM)
            except Exception as e:
                print(e)
