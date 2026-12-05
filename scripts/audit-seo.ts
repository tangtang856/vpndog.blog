import fs from "node:fs";
import path from "node:path";

const DIST = path.join(process.cwd(), "dist");
const SITE_DOMAIN = "https://vpndog.blog";

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(p));
    else if (entry.name.endsWith(".html")) out.push(p);
  }
  return out;
}

function main() {
  const files = walkHtml(DIST);
  const errors: string[] = [];
  const titles = new Map<string, string>();

  for (const f of files) {
    const rel = path.relative(DIST, f).replace(/\\/g, "/");
    const html = fs.readFileSync(f, "utf8");

    // 1. Title check
    const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`${rel}: Missing <title>`);
    } else {
      const t = titleMatch[1].trim();
      if (titles.has(t)) {
        errors.push(`${rel}: Duplicate <title> with ${titles.get(t)} -> "${t}"`);
      } else {
        titles.set(t, rel);
      }
    }

    // 2. Description check
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`${rel}: Missing meta description`);
    }

    // 3. Single H1 check
    const h1Matches = html.match(/<h1[\s>]/gi) || [];
    if (h1Matches.length !== 1) {
      errors.push(`${rel}: Expected exactly 1 <h1>, found ${h1Matches.length}`);
    }

    // 4. Canonical check
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canonMatch || !canonMatch[1].startsWith(SITE_DOMAIN)) {
      errors.push(`${rel}: Invalid or missing canonical (${canonMatch?.[1] || "none"})`);
    }

    // 5. Robots check
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    if (!robotsMatch) {
      errors.push(`${rel}: Missing robots meta`);
    } else if (rel === "404.html" && !robotsMatch[1].includes("noindex")) {
      errors.push(`${rel}: 404 page must have noindex`);
    }

    // 6. Unreplaced template variables or localhost leaks
    if (/\{\{[^}]+\}\}/.test(html)) {
      errors.push(`${rel}: Contains unreplaced {{...}} variable`);
    }
    if (/localhost/i.test(html) || /(?:href|src)="[^"]*127\.0\.0\.1/i.test(html)) {
      errors.push(`${rel}: Contains localhost or 127.0.0.1 URL reference`);
    }

    // 7. JSON-LD syntax validation
    const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of ldMatches) {
      try {
        JSON.parse(m[1]);
      } catch {
        errors.push(`${rel}: Invalid JSON-LD schema`);
      }
    }
  }

  // 8. Sitemap & robots.txt check
  const sitemapPath = path.join(DIST, "sitemap.xml");
  const sitemapIdxPath = path.join(DIST, "sitemap-index.xml");
  const robotsPath = path.join(DIST, "robots.txt");
  if (!fs.existsSync(sitemapPath) || !fs.existsSync(sitemapIdxPath)) {
    errors.push("Missing sitemap.xml or sitemap-index.xml");
  } else {
    const sm = fs.readFileSync(sitemapPath, "utf8");
    if (sm.includes("404.html")) {
      errors.push("sitemap.xml must exclude 404.html");
    }
    if (!sm.includes(`${SITE_DOMAIN}/`)) {
      errors.push("sitemap.xml missing formal domain URLs");
    }
  }
  if (!fs.existsSync(robotsPath)) {
    errors.push("Missing robots.txt");
  }

  if (errors.length > 0) {
    console.error("SEO Audit FAILED:\n" + errors.map((e) => ` - ${e}`).join("\n"));
    process.exit(1);
  }
  console.log(`SEO Audit PASSED across ${files.length} HTML files.`);
}

main();
