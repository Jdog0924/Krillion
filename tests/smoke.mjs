import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const html = await readFile(new URL("index.html", root), "utf8");
const css = await readFile(new URL("styles.css", root), "utf8");
const js = await readFile(new URL("game.js", root), "utf8");

assert.match(html, /name="description"/);
assert.match(html, /property="og:image"/);
assert.match(html, /rel="icon"/);
assert.match(html, /href="\/styles\.css"/);
assert.match(html, /src="\/game\.js"/);
assert.doesNotMatch(html, /fonts\.googleapis\.com/);

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(ids.length, new Set(ids).size, "Static page IDs must be unique");

assert.doesNotThrow(() => new Function(js), "Game JavaScript must parse");
assert.match(js, /id="barLeave"/);
assert.match(js, /id="menuLeave"/);
assert.doesNotMatch(js, /id="lv"/);
assert.match(js, /PUFFER PARTY · BOT SIMULATION/);
assert.match(js, /LOCAL BOT SESSION · NO ONLINE ROOMS/);
assert.match(js, /pendingUnknown/);
assert.match(js, /return\{i:2,t:'Mid-Water',p:\(G\.rev\?RPT:TP\)\[2\],a:name,u:1\}/);
assert.match(js, /\$\('#p'\)\.onclick=party/);
assert.match(js, /STATS &amp; SETTINGS<\/button>.*\+foot\(\)/s);
assert.match(js, /s\.d\?Math\.round\(s\.tp\/s\.d\):0/);
assert.match(js, /function loadDaily/);
assert.ok(!js.includes("$('#barLeave').onclick=$('#menuLeave').onclick=home;"));
assert.ok(js.includes('visibilitychange'));
assert.ok(js.includes('startDiveTimer'));
assert.ok(js.includes('startPartyTimer'));
assert.ok(js.includes('maxlength="80"'));
assert.ok(js.includes('toISOString().slice(0,10)'));
assert.match(js, /Object\.create\(null\)/);
assert.doesNotMatch(js, /window\.claude|claude\.use|\bAIP\b|\bSM\b|getSM\(|XMLHttpRequest|WebSocket|\bfetch\s*\(/);
assert.match(css, /@font-face/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /:focus-visible/);
assert.doesNotMatch(css, /fonts\.googleapis\.com/);
for (const path of ["privacy.html", "terms.html", "cookie-policy.html", "og-image.svg", "favicon.svg"]) {
  const value = await readFile(new URL(path, root), "utf8");
  assert.ok(value.length > 20, path + " must exist");
}
console.log("Krillion source checks passed.");
