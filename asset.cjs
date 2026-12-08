const path = require("node:path");
const fs = require("node:fs");
const LH = "/opt/data/profiles/raj/home/.npm/_npx/68d4b0c02cc20704/node_modules/lighthouse";
const lh = require(LH).default || require(LH);

const url = process.argv[2];
const label = process.argv[3] || "asset";

(async () => {
  const { lhr, artifacts } = await lh(
    url,
    { port: 9222, output: "json", logLevel: "error", onlyCategories: ["performance"] },
    {
      extends: "lighthouse:default",
      settings: {
        formFactor: "mobile",
        throttlingMethod: "simulate",
        throttling: { rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: 4 },
        screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
      },
    },
  );
  fs.writeFileSync(path.join(__dirname, "assets", `${label}-trace.json`), JSON.stringify(artifacts.Trace || {}));
  fs.writeFileSync(path.join(__dirname, "assets", `${label}-lhr.json`), JSON.stringify(lhr));
  const m = lhr.audits.metrics.details.items[0];
  console.log(
    label,
    JSON.stringify({
      FCP: m.firstContentfulPaint,
      LCP: m.largestContentfulPaint,
      loadStart: m.lcpLoadStart,
      loadEnd: m.lcpLoadEnd,
      obsLCP: m.observedLargestContentfulPaint,
      obsTraceEnd: m.observedTraceEnd,
      lcpEl: lhr.audits["largest-contentful-paint-element"]?.details?.items?.[0] || null,
    }),
  );
})();
