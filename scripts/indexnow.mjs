import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const HOST = "jichangcn.click";
const DEFAULT_KEY = "8f4e2a9c7b1d4e6f903a5c8e1b2d7f4a";
const KEY = process.env.INDEXNOW_KEY || DEFAULT_KEY;
const KEY_FILE = path.join(ROOT, `${KEY}.txt`);
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const STATE_FILE = path.join(ROOT, "docs", ".indexnow-hashes.json");
const LOG_FILE = path.join(ROOT, "docs", "indexnow-log.jsonl");

function parseArgs(argv) {
  const args = { dryRun: false, verifyRemote: false, changed: false, urls: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") args.dryRun = true;
    else if (a === "--verify-remote") args.verifyRemote = true;
    else if (a === "--changed") args.changed = true;
    else if (a === "--url" && argv[i + 1]) {
      args.urls.push(argv[++i]);
    } else if (a === "--urls" && argv[i + 1]) {
      args.urls.push(
        ...argv[++i]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      );
    }
  }
  return args;
}

function verifyLocalKeyFile() {
  if (!fs.existsSync(KEY_FILE)) {
    throw new Error(`Missing IndexNow key file: ${KEY_FILE}`);
  }
  const content = fs.readFileSync(KEY_FILE, "utf8").trim();
  if (content !== KEY) {
    throw new Error(`Key file mismatch: expected "${KEY}", got "${content}"`);
  }
  console.log(`[IndexNow] Local key file verified: ${KEY}.txt`);
}

async function verifyRemoteKeyFile() {
  const res = await fetch(KEY_LOCATION);
  const text = (await res.text()).trim();
  if (!res.ok || text !== KEY) {
    throw new Error(`Remote key verification failed (${res.status}) at ${KEY_LOCATION}`);
  }
  console.log(`[IndexNow] Remote key file verified at ${KEY_LOCATION}`);
}

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["dist", "node_modules", ".git", "docs", "scripts"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.isFile() && entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

function detectChangedUrls() {
  const prev = fs.existsSync(STATE_FILE)
    ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8"))
    : {};
  const next = {};
  const changed = [];

  for (const file of walkHtml(ROOT)) {
    const rel = path.relative(ROOT, file).replace(/\\/g, "/");
    if (rel === "404.html") continue;
    const html = fs.readFileSync(file, "utf8");
    const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    if (!canonicalMatch) continue;
    const url = canonicalMatch[1].trim();
    const hash = crypto.createHash("sha256").update(html).digest("hex");
    next[url] = hash;
    if (prev[url] !== hash) {
      changed.push(url);
    }
  }

  return { changed, next };
}

function appendLog(entry) {
  fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true });
  fs.appendFileSync(LOG_FILE, JSON.stringify(entry) + "\n", "utf8");
}

async function submitBatch(urls, dryRun) {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls
  };

  if (dryRun) {
    console.log("[IndexNow DRY RUN] Payload preview:", JSON.stringify(payload, null, 2));
    appendLog({ timestamp: new Date().toISOString(), mode: "dry-run", count: urls.length, urls });
    return true;
  }

  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const bodyText = await res.text();
      appendLog({
        timestamp: new Date().toISOString(),
        attempt,
        status: res.status,
        count: urls.length,
        urls,
        response: bodyText.slice(0, 300)
      });

      if (res.ok) {
        console.log(
          `[IndexNow] Submitted ${urls.length} URL(s), HTTP ${res.status}. Note: HTTP 200/202 confirms receipt by IndexNow only, NOT guaranteed Bing indexing.`
        );
        return true;
      }

      if (res.status === 429 || res.status >= 500) {
        console.warn(`[IndexNow] Attempt ${attempt} got HTTP ${res.status}; retrying...`);
        await new Promise((r) => setTimeout(r, attempt * 1500));
        continue;
      }

      throw new Error(`IndexNow rejected request with HTTP ${res.status}: ${bodyText}`);
    } catch (err) {
      if (attempt === maxAttempts) throw err;
      await new Promise((r) => setTimeout(r, attempt * 1500));
    }
  }
  return false;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  verifyLocalKeyFile();
  if (args.verifyRemote) {
    await verifyRemoteKeyFile();
  }

  let targetUrls = args.urls.filter((u) => u.startsWith(`https://${HOST}/`));
  let nextHashes = null;

  if (args.changed) {
    const res = detectChangedUrls();
    targetUrls = res.changed;
    nextHashes = res.next;
  }

  if (targetUrls.length === 0) {
    console.log(
      "No URLs selected. Usage:\n" +
        "  npm run indexnow -- --url https://jichangcn.click/\n" +
        "  npm run indexnow -- --urls https://jichangcn.click/,https://jichangcn.click/compare/\n" +
        "  npm run indexnow -- --changed [--dry-run] [--verify-remote]"
    );
    return;
  }

  const ok = await submitBatch(targetUrls, args.dryRun);
  if (ok && nextHashes && !args.dryRun) {
    fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
    fs.writeFileSync(STATE_FILE, JSON.stringify(nextHashes, null, 2), "utf8");
  }
}

main().catch((err) => {
  console.error("[IndexNow Error]", err.message);
  process.exit(1);
});
