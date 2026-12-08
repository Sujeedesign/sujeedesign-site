// Passerelle de mesure : gzip les réponses texte comme Traefik le fait en prod,
// pour que Lantern voie les mêmes tailles de transfert qu'en production.
const http = require("node:http");
const zlib = require("node:zlib");

const UP = { host: "127.0.0.1", port: Number(process.env.UP_PORT || 3105) };
const PORT = Number(process.env.PORT || 3106);
const ZIP = /text\/|javascript|json|svg|xml|css/i;

http
  .createServer((req, res) => {
    const accepts = String(req.headers["accept-encoding"] || "");
    const up = http.request(
      { ...UP, method: req.method, path: req.url, headers: { ...req.headers, "accept-encoding": "identity" } },
      (ur) => {
        const headers = { ...ur.headers };
        const canZip = /gzip/.test(accepts) && ZIP.test(String(ur.headers["content-type"] || "")) && !ur.headers["content-encoding"];
        delete headers["content-length"];
        delete headers["transfer-encoding"];
        if (canZip) {
          headers["content-encoding"] = "gzip";
          headers["vary"] = "Accept-Encoding";
        }
        res.writeHead(ur.statusCode || 502, headers);
        if (canZip) ur.pipe(zlib.createGzip({ level: 9 })).pipe(res);
        else ur.pipe(res);
      },
    );
    up.on("error", () => {
      res.writeHead(502);
      res.end("bad gateway");
    });
    req.pipe(up);
  })
  .listen(PORT, "127.0.0.1", () => console.log("proxy " + PORT + " -> " + UP.port));
