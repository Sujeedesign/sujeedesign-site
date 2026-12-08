// Mesure Lighthouse mobile/simulate N fois, sort les médianes utiles.
const path = require("node:path");
const fs = require("node:fs");
const LH = "/opt/data/profiles/raj/home/.npm/_npx/68d4b0c02cc20704/node_modules/lighthouse";
const lighthouse = require(LH).default || require(LH);

const url = process.argv[2];
const runs = Number(process.argv[3] || 5);
const label = process.argv[4] || "run";
const dir = path.join(__dirname, "lh");
fs.mkdirSync(dir, { recursive: true });

const chromePath = "/opt/hermes/tools/chromium-1208/chrome-linux/chrome";

const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
};

(async () => {
  const rows = [];
  for (let i = 0; i < runs; i++) {
    const r = await lighthouse(
      url,
      { port: 9222, output: "json", logLevel: "error", onlyCategories: ["performance"] },
      {
        extends: "lighthouse:default",
        settings: {
          formFactor: "mobile",
          throttlingMethod: "simulate",
          throttling: { rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: 4 },
          screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
          chromeFlags: ["--headless=new", "--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
          maxWaitForLoad: 60000,
        },
      },
    );
    const { lhr } = r;
    fs.writeFileSync(path.join(dir, `${label}-${i + 1}.json`), JSON.stringify(lhr));
    const a = (id) => lhr.audits[id]?.numericValue ?? null;
    const row = {
      score: Math.round((lhr.categories.performance.score || 0) * 100),
      FCP: a("first-contentful-paint"),
      LCPsim: a("largest-contentful-paint"),
      LCPobs: a("metrics") && lhr.audits.metrics.details.items[0].observedLargestContentfulPaint,
      TBT: a("total-blocking-time"),
      CLS: a("cumulative-layout-shift"),
      SI: a("speed-index"),
      mainthread: a("mainthread-work-breakdown"),
      bootup: a("bootup-time"),
      cssBytes: (() => {
        const items = lhr.audits["network-requests"]?.details?.items || [];
        return items.filter((x) => /\.css/.test(x.url)).reduce((s, x) => s + (x.transferSize || 0), 0);
      })(),
    };
    rows.push(row);
    console.log(`${label} #${i + 1}`, JSON.stringify(row));
  }
  const keys = ["score", "FCP", "LCPsim", "LCPobs", "TBT", "CLS", "SI", "mainthread", "bootup"];
  const out = {};
  for (const k of keys) out[k] = median(rows.map((r) => r[k]).filter((v) => v != null));
  console.log("MEDIANES " + label, JSON.stringify(out));
  fs.writeFileSync(path.join(dir, `${label}-median.json`), JSON.stringify({ rows, medians: out }, null, 2));
})();
