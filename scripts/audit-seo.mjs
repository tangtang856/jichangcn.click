import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DOMAIN = "https://jichangcn.click";

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["dist", "node_modules", ".git", "docs", "scripts"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.isFile() && entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

const files = walkHtml(ROOT).sort();
const titles = new Map();
const errors = [];

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");

  // 1. Title check
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[${rel}] Missing or empty <title>`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      errors.push(`[${rel}] Duplicate <title> "${t}" (also in ${titles.get(t)})`);
    } else {
      titles.set(t, rel);
    }
  }

  // 2. Meta description & keywords (for brand pages)
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  if (!descMatch || descMatch[1].trim().length < 15) {
    errors.push(`[${rel}] Missing or too short meta description`);
  }
  if (/^(?:airport|review)\/[^/]+\/index\.html$/.test(rel)) {
    const kwMatch = html.match(/<meta\s+name=["']keywords["']\s+content=["']([^"']*)["']/i);
    if (!kwMatch || kwMatch[1].trim().length < 5) {
      errors.push(`[${rel}] Brand page missing meta keywords (TDK)`);
    }
  }

  // 3. Single H1
  const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`[${rel}] Expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  // 4. Canonical check
  const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!canonicalMatch) {
    errors.push(`[${rel}] Missing canonical link`);
  } else {
    const c = canonicalMatch[1];
    if (!c.startsWith(`${DOMAIN}/`) || c.includes("localhost") || c.includes("127.0.0.1")) {
      errors.push(`[${rel}] Invalid canonical URL: ${c}`);
    }
  }

  // 5. Robots check
  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
  if (!robotsMatch) {
    errors.push(`[${rel}] Missing robots meta tag`);
  } else if (rel === "404.html" && !robotsMatch[1].toLowerCase().includes("noindex")) {
    errors.push(`[${rel}] 404.html must have noindex`);
  }

  // 6. Unreplaced template variables
  if (/\{\{[^}]+\}\}/.test(html)) {
    errors.push(`[${rel}] Contains unreplaced {{...}} placeholder`);
  }

  // 7. JSON-LD validity
  const jsonLdMatches = [...html.matchAll(/<script\s+type=["']application\/ld\+json["']>\s*([\s\S]*?)\s*<\/script>/gi)];
  if (jsonLdMatches.length === 0) {
    errors.push(`[${rel}] Missing JSON-LD structured data`);
  }
  for (const m of jsonLdMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`[${rel}] Invalid JSON-LD: ${e.message}`);
    }
  }
}

// 8. Sitemap & robots.txt check
const robotsTxtPath = path.join(ROOT, "robots.txt");
if (!fs.existsSync(robotsTxtPath)) {
  errors.push("Missing robots.txt");
} else {
  const rtxt = fs.readFileSync(robotsTxtPath, "utf8");
  if (!rtxt.includes(`Sitemap: ${DOMAIN}/sitemap-index.xml`)) {
    errors.push("robots.txt missing official Sitemap directive");
  }
}

const sitemapPath = path.join(ROOT, "sitemap.xml");
const sitemapIndexPath = path.join(ROOT, "sitemap-index.xml");
if (!fs.existsSync(sitemapPath) || !fs.existsSync(sitemapIndexPath)) {
  errors.push("Missing sitemap.xml or sitemap-index.xml (run npm run build first)");
} else {
  const sm = fs.readFileSync(sitemapPath, "utf8");
  if (sm.includes("404.html") || sm.includes("localhost")) {
    errors.push("sitemap.xml contains invalid or 404 URL");
  }
}

if (errors.length > 0) {
  console.error("SEO Audit FAILED:\n" + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}

console.log(`SEO Audit PASSED: ${files.length} HTML pages checked, 0 issues found.`);
