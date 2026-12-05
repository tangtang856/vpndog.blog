import fs from "node:fs";
import path from "node:path";

const SITE_HOST = "vpndog.blog";
const SITE_ORIGIN = `https://${SITE_HOST}`;
const DEFAULT_KEY = "vpndog2026indexnowkey9f3a8c1e";
const ENDPOINT = "https://api.indexnow.org/indexnow";

function getKey(): string {
  return process.env.INDEXNOW_KEY || DEFAULT_KEY;
}

function verifyKeyFile(key: string): boolean {
  const keyFile = path.join(process.cwd(), "dist", `${key}.txt`);
  if (!fs.existsSync(keyFile)) {
    console.error(`[IndexNow] Missing key verification file: ${keyFile}`);
    return false;
  }
  const content = fs.readFileSync(keyFile, "utf8").trim();
  if (content !== key) {
    console.error(`[IndexNow] Key file content mismatch in ${keyFile}`);
    return false;
  }
  return true;
}

async function submitWithRetry(urls: string[], key: string, maxRetries = 3): Promise<boolean> {
  const payload = {
    host: SITE_HOST,
    key,
    keyLocation: `${SITE_ORIGIN}/${key}.txt`,
    urlList: urls
  };

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      console.log(`[IndexNow] Attempt ${attempt}: HTTP ${res.status} ${res.statusText} ${text ? `- ${text}` : ""}`);
      if (res.status >= 200 && res.status < 300) {
        console.log("[IndexNow] Submission accepted by IndexNow endpoint. Note: HTTP 200/202 only confirms receipt, NOT guaranteed Bing indexing.");
        return true;
      }
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        console.error("[IndexNow] Client error, stopping retries.");
        return false;
      }
    } catch (err) {
      console.error(`[IndexNow] Attempt ${attempt} network error:`, err instanceof Error ? err.message : err);
    }
    if (attempt < maxRetries) {
      const delayMs = 1000 * Math.pow(2, attempt - 1);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return false;
}

function parseArgs(): { urls: string[]; dryRun: boolean } {
  const args = process.argv.slice(2);
  const urls: string[] = [];
  let dryRun = false;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--dry-run") {
      dryRun = true;
    } else if (a === "--url" && args[i + 1]) {
      urls.push(args[++i]);
    } else if (a === "--urls" && args[i + 1]) {
      urls.push(...args[++i].split(",").map((s: string) => s.trim()).filter(Boolean));
    }
  }
  return { urls, dryRun };
}

async function main() {
  const key = getKey();
  if (!verifyKeyFile(key)) {
    process.exit(1);
  }

  const { urls, dryRun } = parseArgs();
  if (urls.length === 0) {
    console.log("Usage:");
    console.log("  npm run indexnow -- --url https://vpndog.blog/ranking/overall/");
    console.log("  npm run indexnow -- --urls https://vpndog.blog/,https://vpndog.blog/compare/");
    console.log("  Add --dry-run to validate payload without sending HTTP request.");
    console.log("Policy: Never blindly submit all URLs on every build; only submit newly added or updated URLs after deployment.");
    return;
  }

  const invalid = urls.filter((u) => !u.startsWith(`${SITE_ORIGIN}/`));
  if (invalid.length > 0) {
    console.error(`[IndexNow] Invalid URL(s) not matching ${SITE_ORIGIN}:`, invalid);
    process.exit(1);
  }

  if (dryRun) {
    console.log("[IndexNow] Dry run OK. Key verified. URLs ready:", urls);
    return;
  }

  const ok = await submitWithRetry(urls, key);
  if (!ok) process.exit(1);
}

main();
