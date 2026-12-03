import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const DOMAIN = "https://jichangcn.click";

const STATIC_DIRS = [
  "css",
  "js",
  "images",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer"
];

const STATIC_ROOT_FILES = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "sitemap-index.xml",
  "8f4e2a9c7b1d4e6f903a5c8e1b2d7f4a.txt"
];

function walkHtml(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["dist", "node_modules", ".git", "docs", "scripts"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, results);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function generateSitemaps() {
  const htmlFiles = walkHtml(ROOT).sort();
  const entries = [];
  let latestDate = "2026-12-03";

  for (const file of htmlFiles) {
    const rel = path.relative(ROOT, file).replace(/\\/g, "/");
    if (rel === "404.html") continue;

    const content = fs.readFileSync(file, "utf8");
    const robotsMatch = content.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
    if (robotsMatch && robotsMatch[1].toLowerCase().includes("noindex")) continue;

    const canonicalMatch = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    if (!canonicalMatch) continue;

    const url = canonicalMatch[1].trim();
    if (!url.startsWith(`${DOMAIN}/`)) continue;

    const mtime = formatDate(fs.statSync(file).mtime);
    if (mtime > latestDate) latestDate = mtime;

    entries.push({ url, lastmod: mtime });
  }

  const unique = [];
  const seen = new Set();
  for (const e of entries) {
    if (!seen.has(e.url)) {
      seen.add(e.url);
      unique.push(e);
    }
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique
  .map(
    (e) => `  <url>
    <loc>${e.url}</loc>
    <lastmod>${e.lastmod}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${DOMAIN}/sitemap.xml</loc>
    <lastmod>${latestDate}</lastmod>
  </sitemap>
</sitemapindex>
`;

  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");
  fs.writeFileSync(path.join(ROOT, "sitemap-index.xml"), sitemapIndexXml, "utf8");
  return unique.length;
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function buildDist() {
  const count = generateSitemaps();

  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST, { recursive: true });

  for (const file of STATIC_ROOT_FILES) {
    const src = path.join(ROOT, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(DIST, file));
    }
  }

  for (const dir of STATIC_DIRS) {
    const src = path.join(ROOT, dir);
    if (fs.existsSync(src)) {
      copyRecursive(src, path.join(DIST, dir));
    }
  }

  console.log(`Build complete: ${count} canonical URLs in sitemap.xml, output synced to dist/`);
}

buildDist();
