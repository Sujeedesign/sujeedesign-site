// Une passe Lighthouse avec des URL bloquées, pour mesurer le plancher.
const path = require("node:path");
const fs = require("node:fs");
const LH = "/opt/data/profiles/raj/home/.npm/_npx/68d4b0c02cc20704/node_modules/lighthouse";
const lighthouse = require(LH).default || require(LH);

const url = process.argv[2];
const label = process.argv[3];
const block = (process.argv[4] || "").split(",").filter(Boolean);

(async () => {
  const { lhr } = await lighthouse(
    url,
    { port: 9222, output: "json", logLevel: "error", onlyCategories: ["performance"] },
    {
      extends: "lighthouse:default",
      settings: {
        formFactor: "mobile",
        throttlingMethod: "simulate",
        throttling: { rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: 4 },
        screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
        blockedUrlPatterns: block,
        maxWaitForLoad: 60000,
      },
    },
  );
  fs.writeFileSync(path.join(__dirname, "lh", `${label}.json`), JSON.stringify(lhr));
  const a = (id) => lhr.audits[id].numericValue;
  console.log(
    label,
    JSON.stringify({
      score: Math.round(lhr.categories.performance.score * 100),
      FCP: Math.round(a("first-contentful-paint")),
      LCPsim: Math.round(a("largest-contentful-paint")),
      TBT: Math.round(a("total-blocking-time")),
      SI: Math.round(a("speed-index")),
      mainthread: Math.round(a("mainthread-work-breakdown")),
      load: lhr.audits.metrics.details.items[0].lcpLoadEnd,
      obs: lhr.audits.metrics.details.items[0].observedLargestContentfulPaint,
    }),
  );
})();
