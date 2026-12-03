import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { build } from "vite";
import { pages, pageTitle, siteName, siteUrl } from "../src/site.js";

await build();
await build({
  build: { ssr: "src/prerender.jsx", outDir: "dist-ssr" },
});

const { renderPage, link, mail } = await import("../dist-ssr/prerender.js");
const template = await readFile("dist/index.html", "utf8");
const paths = Object.keys(pages);
const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");
const metadata = /<title>[^<]*<\/title>\s*<!-- page metadata -->/;

const studio = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: `${siteUrl}/`,
  email: mail.contact.replace("mailto:", ""),
  sameAs: Object.values(link),
}).replaceAll("<", "\\u003c");

assert.ok(template.includes('<div id="root"></div>'), "The built HTML must contain the empty React root");
assert.match(template, metadata, "The built HTML must contain the title and metadata marker");

for (const path of paths) {
  const body = await renderPage(path);
  assert.match(body, /<h1[ >]/, `${path} must have a rendered page heading`);
  if (path === "/") {
    for (const target of paths.filter((target) => target !== "/")) {
      assert.ok(body.includes(`href="${target}"`), `The homepage must link to ${target}`);
    }
  }

  const head = [
    `<title>${escapeHtml(pageTitle(path))}</title>`,
    `<meta name="description" content="${escapeHtml(pages[path].description)}" />`,
    `<link rel="canonical" href="${siteUrl}${path}" />`,
  ];
  if (path === "/") head.push(`<script type="application/ld+json">${studio}</script>`);

  const html = template
    .replace(metadata, () => head.join("\n    "))
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const file = path === "/" ? "dist/index.html" : `dist${path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const urls = paths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join("\n");
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`Prerendered ${paths.length} pages and generated sitemap.xml and robots.txt.`);
