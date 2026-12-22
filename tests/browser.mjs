import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml"
};
const server = createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url, "http://127.0.0.1").pathname;
    const relative = decodeURIComponent(pathname === "/" ? "/index.html" : pathname);
    const file = resolve(root, "." + relative);
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end("Not found");
  }
});

await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const address = server.address();
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const pageErrors = [];
page.on("pageerror", (error) => pageErrors.push(error.message));

try {
  await page.goto("http://127.0.0.1:" + address.port, { waitUntil: "networkidle" });
  await page.locator("#d").click();
  await page.locator(".gm").waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "Krillion must not scroll horizontally on a phone-sized viewport.");
  await page.locator("#in").fill("zzzzzz");
  await page.locator("#db").click();
  await page.waitForFunction(() => Boolean(document.querySelector(".rv")) || Boolean(document.querySelector("#rj")?.textContent && document.querySelector("#rj").textContent !== "checking…"));
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "The active game screen must not overflow horizontally on mobile.");
  await page.locator("#lv").click();
  await page.locator("#d").waitFor();

  await page.locator("#k").click();
  await page.locator('[data-k="history"]').click();
  await page.locator(".gm").waitFor();
  await page.locator("#lv").click();
  await page.locator('[data-k="history"]').waitFor();
  await page.locator("#lv").click();
  await page.locator("#d").waitFor();

  await page.locator("#x").click();
  await page.locator("#lt").click();
  assert.ok(await page.locator("body").evaluate((el) => el.classList.contains("lt")));
  await page.locator("#lv").click();

  assert.equal(await page.locator(".legal-links a").count(), 3);
  await page.locator('.legal-links a[href="/privacy.html"]').click();
  await page.waitForURL("**/privacy.html");
  assert.match(await page.title(), /Privacy notice/);

  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      get() { throw new DOMException("Storage disabled for this test", "SecurityError"); }
    });
  });
  await page.goto("http://127.0.0.1:" + address.port, { waitUntil: "networkidle" });
  await page.locator("#x").click();
  await page.locator("#dl").fill("DELETE");
  await page.locator("#de").click();
  await page.locator("#d").waitFor();

  assert.deepEqual(pageErrors, [], "Krillion must not throw when browser storage is unavailable or during navigation.");
  console.log("Krillion browser checks passed: daily dive, themed pack, stats, theme toggle, and privacy navigation.");
} finally {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
}
