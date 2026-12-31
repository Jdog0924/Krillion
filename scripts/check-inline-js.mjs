import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");

if (!/<script\s+src=["']\/app\.js["'][^>]*defer[^>]*><\/script>/i.test(html)) {
  throw new Error("Krillion must load its application from /app.js with defer.");
}
if ((html.match(/name="twitter:card"/g) || []).length !== 1) {
  throw new Error("The page must declare exactly one Twitter card type.");
}

const inlineScripts = [...html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
  .filter((match) => match[1].trim().length > 0);
if (inlineScripts.length) throw new Error("Unexpected inline JavaScript remains in index.html.");

new vm.Script(app, { filename: "app.js" });
if (!app.includes("new Date().toISOString().slice(0,10)")) {
  throw new Error("Daily challenge keys must use one UTC date across time zones.");
}
if (app.includes("POWERED BY SUTTON AI")) throw new Error("Unsupported Sutton AI power claim remains.");
if (app.includes("PUFFER PARTY (WORK IN PROGRESS)")) throw new Error("Disabled unfinished mode is still advertised.");
for (const path of ["/privacy.html", "/terms.html", "/cookie-policy.html", "/favicon.svg", "/og-image.jpg"]) {
  if (!html.includes(path) && !app.includes(path)) throw new Error("Missing link or asset: " + path);
}
if (readFileSync(new URL("../og-image.jpg", import.meta.url)).subarray(0, 2).toString("hex") !== "ffd8") throw new Error("Missing JPEG social preview.");
console.log("Krillion external script and product-baseline checks passed.");
