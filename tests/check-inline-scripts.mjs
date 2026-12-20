import { readFileSync, mkdtempSync, writeFileSync, rmSync, existsSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const inlineScripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
  .map((match) => match[1])
  .filter((source) => source.trim().length > 0);

if (inlineScripts.length === 0) {
  throw new Error("No inline JavaScript was found in index.html.");
}

const tempDirectory = mkdtempSync(join(tmpdir(), "inline-script-check-"));
try {
  inlineScripts.forEach((source, index) => {
    const file = join(tempDirectory, "inline-" + (index + 1) + ".js");
    writeFileSync(file, source, "utf8");
    const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    if (result.status !== 0) {
      throw new Error(
        "Inline script " + (index + 1) + " failed Node syntax validation.\n" + (result.stderr || result.stdout),
      );
    }
  });
  console.log("Validated JavaScript syntax in " + inlineScripts.length + " inline script(s).");
} finally {
  rmSync(tempDirectory, { recursive: true, force: true });
}

const requiredLocalAssets = [
  "../assets/fonts/press-start-2p/PressStart2P-Regular.ttf",
  "../assets/fonts/press-start-2p/OFL.txt",
  "../assets/fonts/vt323/VT323-Regular.ttf",
  "../assets/fonts/vt323/OFL.txt",
  "../favicon.svg",
  "../social-preview.svg"
];
for (const asset of requiredLocalAssets) {
  const path = new URL(asset, import.meta.url);
  if (!existsSync(path)) throw new Error("Missing required local asset: " + asset);
}
if (statSync(new URL("../assets/fonts/press-start-2p/PressStart2P-Regular.ttf", import.meta.url)).size < 50000) {
  throw new Error("Press Start 2P font file is unexpectedly small.");
}
if (statSync(new URL("../assets/fonts/vt323/VT323-Regular.ttf", import.meta.url)).size < 50000) {
  throw new Error("VT323 font file is unexpectedly small.");
}
if (/fonts\.googleapis\\.com|fonts\.gstatic\\.com/i.test(html)) {
  throw new Error("Krillion must not load remote Google Fonts.");
}
for (const marker of ['property="og:image"', 'name="twitter:card"', 'rel="icon"', ":focus-visible", "prefers-reduced-motion"]) {
  if (!html.includes(marker)) throw new Error("Missing metadata or accessibility support: " + marker);
}
const preview = readFileSync(new URL("../social-preview.svg", import.meta.url), "utf8");
if (!/<svg[^>]+width="1200"[^>]+height="630"/.test(preview)) {
  throw new Error("Social preview must use a 1200 by 630 view.");
}
console.log("Validated local fonts, license files, share metadata, keyboard focus, and reduced-motion support.");

for (const [path, marker] of [
  ["../privacy.html", "Prototype notice."],
  ["../terms.html", "Prototype terms only."],
  ["../cookies.html", "Prototype notice."]
]) {
  const page = readFileSync(new URL(path, import.meta.url), "utf8");
  if (!page.includes(marker)) throw new Error("Missing transparent legal notice: " + path);
  if (!page.includes("maintainer's GitHub profile") && path !== "../cookies.html") {
    throw new Error("Missing prototype contact route: " + path);
  }
}
if (!html.includes('href="/privacy.html"') || !html.includes('href="/terms.html"') || !html.includes('href="/cookies.html"')) {
  throw new Error("Game footer must link its privacy, terms, and storage notices.");
}
