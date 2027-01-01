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

/* Exercise the actual ocean renderer in a deterministic animation-frame harness. */
const section = app.slice(app.indexOf("/* ocean canvas */"), app.indexOf("/* Claude judge */"));
const frames = new Map();
let id = 0, paints = 0;
const handlers = {}, docHandlers = {};
const motion = { matches: true, addEventListener(type, fn){ handlers[type] = fn; } };
const document = { hidden: false, addEventListener(type, fn){ docHandlers[type] = fn; } };
const ctx = { createLinearGradient(){return { addColorStop(){} };}, fillRect(){paints++;}, strokeRect(){} };
const sandbox = vm.createContext({
  document, matchMedia: () => motion, $: () => ({ getContext: () => ctx }),
  innerWidth: 400, innerHeight: 300, R: () => .5, FG: ["."],
  requestAnimationFrame(fn){frames.set(++id,fn);return id;},
  cancelAnimationFrame(key){frames.delete(key);},
  addEventListener(type,fn){handlers[type]=fn;}
});
const check = (ok, message) => { if(!ok) throw new Error(message); };
const tick = () => { const entry = frames.entries().next().value; check(entry, "No queued frame"); frames.delete(entry[0]);entry[1](1000); };
new vm.Script(section).runInContext(sandbox);
check(frames.size===1,"Initial frame must be scheduled once");
tick();
check(paints>0&&frames.size===0,"Reduced motion must paint once and stop");
vm.runInContext("setOceanDepth(2000);setOceanDepth(3000)",sandbox);
check(frames.size===1,"Depth changes must coalesce into one frame");
tick();
check(vm.runInContext("DN",sandbox)===3000&&frames.size===0,"Reduced motion must immediately paint the latest depth");
handlers.resize();tick();
check(frames.size===0,"Resize must repaint once with reduced motion");
motion.matches=false;handlers.change();tick();
check(frames.size===1,"Normal motion must continue animating");
document.hidden=true;docHandlers.visibilitychange();
check(frames.size===0,"Hidden tab must cancel animation");
vm.runInContext("setOceanDepth(1000)",sandbox);
check(frames.size===0,"Hidden tab must not schedule on depth changes");
document.hidden=false;docHandlers.visibilitychange();tick();
check(frames.size===1,"Visible tab must resume normal motion");
motion.matches=true;handlers.change();tick();
check(frames.size===0&&vm.runInContext("DN",sandbox)===1000,"Switching to reduced motion must stop and snap to current depth");
console.log("Krillion ocean rendering lifecycle checks passed.");
