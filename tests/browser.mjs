import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    const pathname = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
    const file = resolve(root, "." + pathname);
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end("Not found");
  }
});

await new Promise((resolveListen, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolveListen);
});

let browser;
try {
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const pageErrors = [];
  const externalRequests = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("dialog", dialog => dialog.accept());
  page.on("request", request => {
    const url = new URL(request.url());
    if (url.hostname !== "127.0.0.1" && url.protocol !== "data:") externalRequests.push(request.url());
  });

  const port = server.address().port;
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "domcontentloaded" });
  await page.locator("#d").click();
  await page.locator("#in").waitFor();
  assert.equal(await page.locator("#db").isEnabled(), true, "Daily dive submit button should be enabled.");
  await page.locator("#menuLeave").click();

  await page.locator("#k").click();
  await page.locator("[data-k]").first().click();
  await page.locator("#in").waitFor();
  const beforePackExit = await page.evaluate(() => ({ menu: !!document.querySelector("#menuLeave"), handler: typeof document.querySelector("#menuLeave")?.onclick, p: !!document.querySelector("#p"), text: document.querySelector("#app")?.innerText.slice(0, 90) }));
  console.log("Pack exit before:", beforePackExit);
  await page.locator("#menuLeave").evaluate(element => element.click());
  await page.waitForTimeout(100);
  const afterPackExit = await page.evaluate(() => ({ menu: !!document.querySelector("#menuLeave"), p: !!document.querySelector("#p"), text: document.querySelector("#app")?.innerText.slice(0, 90) }));
  console.log("Pack exit after:", afterPackExit);

  await page.locator("#p").click();
  await page.locator("#ci").fill("browser test message");
  await page.locator("#ci").press("Enter");
  await page.locator("#ch").getByText("browser test message").waitFor();
  await page.locator("#in").fill("Blue Whale");
  await page.locator("#in").press("Enter");
  await page.locator("#nx #nb").waitFor();
  await page.locator("#barLeave").click();

  await page.locator("#x").click();
  const beforeTheme = await page.locator("body").evaluate(el => el.classList.contains("lt"));
  await page.locator("#lt").click();
  const afterTheme = await page.locator("body").evaluate(el => el.classList.contains("lt"));
  assert.notEqual(afterTheme, beforeTheme, "Theme toggle should change the active theme.");
  await page.locator("#dl").fill("DELETE");
  assert.equal(await page.locator("#de").isEnabled(), true, "Stats deletion should require the confirmation word.");
  await page.locator("#de").click();

  const blockedPage = await context.newPage();
  blockedPage.on("pageerror", error => pageErrors.push(error.message));
  blockedPage.on("dialog", dialog => dialog.accept());
  blockedPage.on("request", request => {
    const url = new URL(request.url());
    if (url.hostname !== "127.0.0.1" && url.protocol !== "data:") externalRequests.push(request.url());
  });
  await blockedPage.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      get() { throw new DOMException("Storage disabled for this test", "SecurityError"); }
    });
  });
  await blockedPage.goto(`http://127.0.0.1:${port}/`, { waitUntil: "domcontentloaded" });
  await blockedPage.locator("#x").click();
  await blockedPage.locator("#dl").fill("DELETE");
  await blockedPage.locator("#de").click();
  await blockedPage.locator("#d").waitFor();
  await blockedPage.close();

  await page.setViewportSize({ width: 390, height: 844 });
  const mobile = await page.evaluate(() => ({
    viewport: window.innerWidth,
    content: document.documentElement.scrollWidth,
  }));
  assert.ok(mobile.content <= mobile.viewport, "Krillion must not scroll horizontally on mobile.");
  assert.deepEqual(pageErrors, [], "Krillion must not throw browser runtime errors.");
  assert.deepEqual(externalRequests, [], "The local game should not make third-party network requests.");
  console.log("Krillion browser interaction checks passed.");
} finally {
  if (browser) await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
