import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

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
const errors = [];
const inboundCounts = new Map();

for (const f of files) {
  inboundCounts.set(path.resolve(f), 0);
}

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const dir = path.dirname(file);
  const html = fs.readFileSync(file, "utf8");
  let outboundInternalHtmlLinks = 0;

  const attrMatches = [...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)];
  for (const m of attrMatches) {
    const val = m[1].trim();
    if (
      !val ||
      val.startsWith("#") ||
      val.startsWith("http://") ||
      val.startsWith("https://") ||
      val.startsWith("mailto:") ||
      val.startsWith("tel:")
    ) {
      continue;
    }

    // Enforce relative path rule (no leading /)
    if (val.startsWith("/")) {
      errors.push(`[${rel}] Forbidden root-absolute path "${val}" (must be relative for file:// compatibility)`);
      continue;
    }

    const cleanVal = val.split("#")[0].split("?")[0];
    const target = path.resolve(dir, cleanVal);
    if (!fs.existsSync(target)) {
      errors.push(`[${rel}] Broken relative reference "${val}" -> ${target}`);
    } else if (target.endsWith(".html") && inboundCounts.has(target)) {
      if (target !== path.resolve(file)) {
        inboundCounts.set(target, inboundCounts.get(target) + 1);
        outboundInternalHtmlLinks++;
      }
    }
  }

  // Enforce sequential next-article pager & strong internal linking on all detail pages
  if (/^(?:blog|guides|review|airport|glossary|recommend|ranking)\/[^/]+\/index\.html$/.test(rel)) {
    if (!html.includes('class="pager-nav"') || !html.includes('class="pager-btn is-next"')) {
      errors.push(`[${rel}] Missing sequential prev/next pager (.pager-nav)`);
    }
    if (outboundInternalHtmlLinks < 5) {
      errors.push(`[${rel}] Insufficient internal links (${outboundInternalHtmlLinks} < 5)`);
    }
  }
}

// Check orphan pages (exclude 404.html)
for (const [absPath, count] of inboundCounts.entries()) {
  const rel = path.relative(ROOT, absPath).replace(/\\/g, "/");
  if (rel === "404.html" || rel === "index.html") continue;
  if (count === 0) {
    errors.push(`[${rel}] Orphan page detected (0 inbound internal links)`);
  }
}

if (errors.length > 0) {
  console.error("Link & Relative Path Check FAILED:\n" + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}

console.log(`Link & Relative Path Check PASSED: ${files.length} pages verified, 0 broken links, 0 root-absolute paths, 0 orphans.`);
