import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, dirname, resolve, relative } from "node:path";
import assert from "node:assert/strict";

const files = readdirSync("dist", { recursive: true }).filter((f) => /\.(html|css)$/.test(f));
let links = 0;
for (const file of files) {
  const path = join("dist", file);
  const html = readFileSync(path, "utf8");
  if (file.endsWith(".html")) {
    assert.equal(html.match(/<h1\b/g)?.length, 1, file + " needs exactly one h1");
    assert(!html.includes("undefined"), file + " has a missing value");
  }
  for (const [, url] of html.matchAll(/(?:href="|src="|url\(['"]?)([^'")]+)/g)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    const [route, anchor] = url.split("#");
    let target = route ? resolve(dirname(path), decodeURIComponent(route)) : path;
    if (route.endsWith("/")) target = join(target, "index.html");
    assert(!relative("dist", target).startsWith("..") && existsSync(target), file + " → " + url);
    if (anchor) assert(readFileSync(target, "utf8").includes('id="' + anchor + '"'), file + " → " + url);
    links++;
  }
}
console.log("Verified " + links + " internal links and asset references.");
