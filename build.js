import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { header, footer } from "./src/chrome.js";
import { home, affiliates } from "./src/home.js";
import { contactSection, contactPage, form } from "./src/contact.js";
import { article, blogPages } from "./src/blog.js";

const out = "dist";
rmSync(out, { recursive: true, force: true });
cpSync("public", out, { recursive: true });
writeFileSync(out + "/.nojekyll", "");

// Keep URLs portable across custom domains, local hosting and GitHub project pages.
function relativeUrls(html, prefix) {
  return html
    .replaceAll("url(&quot;", "url('")
    .replaceAll("&quot;)", "')")
    .replace(/((?:href|src)="|url\(['"]?)\/(?!\/)/g, "$1" + prefix);
}
for (const file of readdirSync(out).filter((x) => x.endsWith(".css"))) {
  const path = out + "/" + file;
  writeFileSync(path, relativeUrls(readFileSync(path, "utf8"), "./"));
}

function readCollection(folder) {
  return readdirSync(folder)
    .filter((name) => name.endsWith(".html"))
    .map((name) => {
      let body = readFileSync(folder + "/" + name, "utf8");
      const info = { slug: name.slice(0, -5) };
      body = body
        .replace(/<title>(.*?)<\/title>/s, (_, text) => {
          info.title = text;
          return "";
        })
        .replace(/<meta\s+name="([^"]+)"\s+content="([^"]*)"\s*\/?\s*>/g, (_, key, text) => {
          info[key] = text;
          return "";
        });
      if (!info.title) throw Error("Missing title in " + name);
      return {
        ...info,
        body: body.trim().replaceAll("<affiliate-logos></affiliate-logos>", affiliates()),
      };
    });
}

const routes = new Set();
function render({ slug, title, description, body }) {
  if (routes.has(slug)) throw Error("Duplicate route: " + slug);
  routes.add(slug);
  const prefix = slug ? "../".repeat(slug.split("/").length) : "./";
  const styles = ["site", "chrome"];
  if (!slug || body.includes("home-affiliates")) styles.push("home");
  if (body.includes("rmg-form")) styles.push("contact");
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${description ? `<meta name="description" content="${description}">` : ""}
<link rel="icon" href="/images/fav2.jpg">
<link rel="preload" href="/fonts/poppins.woff2" as="font" type="font/woff2" crossorigin>
${styles.map((s) => `<link rel="stylesheet" href="/${s}.css">`).join("\n")}
<script src="/menu.js" defer></script>
</head>
<body id="top">
${header()}
<main id="content">${body}</main>
${footer()}
</body>
</html>`;
  mkdirSync(out + "/" + slug, { recursive: true });
  writeFileSync(out + "/" + slug + "/index.html", relativeUrls(html, prefix));
}

render({
  slug: "",
  title: "Medical &amp; Clinical Support for Treatment Programs - Renew Medical Group",
  description:
    "At Renew Medical, we partner with treatment centers to deliver exceptional intake and care management services through our team of skilled providers.",
  body: home() + contactSection(),
});
render({
  slug: "contact",
  title: "Contact - Renew Medical Group",
  description:
    "Contact Renew Medical Group about medical and clinical director services, accreditation and TMS for behavioral health treatment centers. Call (805) 203-0527.",
  body: contactPage(),
});
render({
  slug: "test",
  title: "test - Renew Medical",
  body: `<section class="page-hero"><div><h1>Contact Us</h1></div></section><div class="wrap single band">${form()}</div>`,
});
for (const page of readCollection("content/pages")) render(page);
const posts = readCollection("content/posts").sort((a, b) =>
  (b.listed || b.date).localeCompare(a.listed || a.date),
);
for (const post of posts) render({ ...post, body: article(post, posts) });
for (const page of blogPages(posts)) render(page);
console.log(`Built ${routes.size} pages including ${posts.length} articles.`);
