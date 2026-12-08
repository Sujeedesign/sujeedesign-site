import socket, sys

start = int(sys.argv[1]) if len(sys.argv) > 1 else 3300
count = int(sys.argv[2]) if len(sys.argv) > 2 else 5
found = []
p = start
while len(found) < count and p < start + 500:
    with socket.socket() as s:
        if s.connect_ex(("127.0.0.1", p)) != 0:
            found.append(p)
    p += 1
print(" ".join(map(str, found)))
