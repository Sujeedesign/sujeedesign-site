import os, signal, sys

for arg in sys.argv[1:]:
    pid = int(arg)
    if pid == os.getpid():
        continue
    try:
        os.kill(pid, signal.SIGTERM)
        print("kill", pid)
    except Exception as e:
        print(pid, e)
