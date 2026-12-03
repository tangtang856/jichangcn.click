import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const { SITE_AIRPORTS } = require(path.join(ROOT, "js", "airports-data.js"));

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

// 1. Validate airport database integrity
for (const a of SITE_AIRPORTS) {
  for (const reqField of ["id", "name", "slug", "description", "plans", "protocols", "regions", "advantages", "disadvantages", "suitableFor", "sources", "testStatus"]) {
    if (!a[reqField] || (Array.isArray(a[reqField]) && a[reqField].length === 0)) {
      errors.push(`[airports-data.js] Brand "${a.id}" missing required field "${reqField}"`);
    }
  }
  if (!["tested", "official-data", "unverified"].includes(a.testStatus)) {
    errors.push(`[airports-data.js] Invalid testStatus "${a.testStatus}" for "${a.id}"`);
  }
  if (a.testStatus !== "tested") {
    const aiText = (a.aiSupport || []).join(" ");
    const streamText = (a.streamingSupport || []).join(" ");
    if (!aiText.includes("尚未核实") || !streamText.includes("尚未核实")) {
      errors.push(`[airports-data.js] Untested brand "${a.id}" must mark unverified AI/streaming fields as 尚未核实`);
    }
  }
}

// 2. Validate HTML page substance & no blank/duplicate pages
const seenTextHashes = new Map();
for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainMatch) {
    errors.push(`[${rel}] Missing <main> element`);
    continue;
  }
  const plainText = mainMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (plainText.length < 180) {
    errors.push(`[${rel}] Page content too thin (${plainText.length} chars)`);
  }
  if (seenTextHashes.has(plainText)) {
    errors.push(`[${rel}] Duplicate main content identical to ${seenTextHashes.get(plainText)}`);
  } else {
    seenTextHashes.set(plainText, rel);
  }
}

// 3. Validate keyword-map.csv exists
if (!fs.existsSync(path.join(ROOT, "docs", "keyword-map.csv"))) {
  errors.push("Missing docs/keyword-map.csv");
}

if (errors.length > 0) {
  console.error("Content Validation FAILED:\n" + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}

console.log(`Content Validation PASSED: ${SITE_AIRPORTS.length} database entries and ${files.length} HTML pages validated.`);
