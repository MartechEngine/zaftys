import fs from "fs";
import path from "path";

function check(name, html, needles, forbidden = []) {
  const miss = needles.filter((n) => !html.includes(n));
  const bad = forbidden.filter((f) => html.includes(f));
  if (miss.length || bad.length) {
    console.log(
      `FAIL ${name}:` +
        (miss.length ? ` missing=[${miss.join(" | ")}]` : "") +
        (bad.length ? ` forbidden=[${bad.join(" | ")}]` : ""),
    );
    return false;
  }
  console.log(`OK   ${name}`);
  return true;
}

const checks = [
  check(
    "home",
    fs.readFileSync("dist/index.html", "utf8"),
    [
      "ZAFTYS | Contract Logistics &amp; Agentic Transport OS India",
      'og:site_name" content="ZAFTYS"',
      'name="robots" content="max-image-preview:large"',
      "application/ld+json",
    ],
    ["LogisticsService", "DeliveryService", "lcp-shell"],
  ),
  check(
    "about",
    fs.readFileSync("dist/about/index.html", "utf8"),
    ["About Us", "Badnera", 'rel="canonical" href="https://zaftys.com/about"'],
    ["lcp-shell"],
  ),
  check(
    "corridors-hub",
    fs.readFileSync("dist/logistics/corridors/index.html", "utf8"),
    ["Corridors", "application/ld+json", 'rel="canonical" href="https://zaftys.com/logistics/corridors"'],
    ["LogisticsService", "DeliveryService"],
  ),
  check(
    "corridor-leaf",
    fs.readFileSync("dist/logistics/corridors/surat-hazira-nagpur-chandrapur/index.html", "utf8"),
    ["Hazira", '"@type":"Service"', 'rel="canonical" href="https://zaftys.com/logistics/corridors/surat-hazira-nagpur-chandrapur"'],
    ["DeliveryService"],
  ),
  check(
    "global-tools-hub",
    fs.readFileSync("dist/tools/index.html", "utf8"),
    ['og:locale" content="en_US"', 'rel="canonical" href="https://zaftys.com/tools"', "CollectionPage"],
  ),
  check(
    "global-cbm-tool",
    fs.readFileSync("dist/tools/cbm-dim-weight-calculator/index.html", "utf8"),
    [
      'og:locale" content="en_US"',
      'rel="canonical" href="https://zaftys.com/tools/cbm-dim-weight-calculator"',
      '"priceCurrency":"USD"',
      "https://zaftys.com/tools/cbm-dim-weight-calculator",
    ],
    ["https://zaftys.com/free-tools/cbm-dim-weight-calculator", "Worked Indian Example", "MoRTH/CGST"],
  ),
];

const adsTxtExists = fs.existsSync(path.join("dist", "ads.txt"));
console.log(adsTxtExists ? "OK   dist/ads.txt" : "FAIL dist/ads.txt missing");

process.exit(checks.every(Boolean) && adsTxtExists ? 0 : 1);
