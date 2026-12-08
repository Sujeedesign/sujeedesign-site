// Mesure appariée : alterne deux URL N fois dans le même navigateur.
const path = require("node:path");
const fs = require("node:fs");
const LH = "/opt/data/profiles/raj/home/.npm/_npx/68d4b0c02cc20704/node_modules/lighthouse";
const lighthouse = require(LH).default || require(LH);

const [urlA, urlB, nArg] = process.argv.slice(2);
const N = Number(nArg || 6);

const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

async function run(url) {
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
        maxWaitForLoad: 60000,
      },
    },
  );
  const m = lhr.audits.metrics.details.items[0];
  return {
    LCP: m.largestContentfulPaint,
    FCP: m.firstContentfulPaint,
    obs: m.observedLargestContentfulPaint,
    TBT: lhr.audits["total-blocking-time"].numericValue,
    score: Math.round(lhr.categories.performance.score * 100),
    mt: lhr.audits["mainthread-work-breakdown"].numericValue,
  };
}

(async () => {
  const rows = { A: [], B: [] };
  for (let i = 0; i < N; i++) {
    // ordre alterné pour annuler une éventuelle dérive
    if (i % 2 === 0) {
      rows.A.push(await run(urlA));
      rows.B.push(await run(urlB));
    } else {
      rows.B.push(await run(urlB));
      rows.A.push(await run(urlA));
    }
    console.log(`paire ${i + 1}: A ${Math.round(rows.A[i].LCP)} / B ${Math.round(rows.B[i].LCP)}`);
  }
  const keys = ["LCP", "FCP", "obs", "TBT", "score", "mt"];
  const sum = (rows, k) => rows.map((r) => r[k]);
  console.log("A médianes", JSON.stringify(Object.fromEntries(keys.map((k) => [k, Math.round(median(sum(rows.A, k)))]))));
  console.log("B médianes", JSON.stringify(Object.fromEntries(keys.map((k) => [k, Math.round(median(sum(rows.B, k)))]))));
  const diffs = rows.A.map((r, i) => r.LCP - rows.B[i].LCP);
  console.log("écart LCP A-B par paire:", diffs.map((d) => Math.round(d)).join(", "), "| médian", Math.round(median(diffs)));
  const diffsT = rows.A.map((r, i) => r.TBT - rows.B[i].TBT);
  console.log("écart TBT A-B par paire:", diffsT.map((d) => Math.round(d)).join(", "), "| médian", Math.round(median(diffsT)));
  fs.writeFileSync(path.join(__dirname, "lh", `pairs-${Date.now()}.json`), JSON.stringify(rows, null, 2));
})();
