import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports.js";
import { ARTICLES } from "../src/data/content.js";

const DIST = path.join(process.cwd(), "dist");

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
  const errors: string[] = [];

  // 1. Validate Airport Database integrity
  if (AIRPORTS.length < 5) {
    errors.push(`Expected at least 5 airport profiles, found ${AIRPORTS.length}`);
  }
  const slugs = new Set<string>();
  for (const a of AIRPORTS) {
    if (slugs.has(a.slug)) errors.push(`Duplicate airport slug: ${a.slug}`);
    slugs.add(a.slug);
    if (!a.sources || a.sources.length === 0) {
      errors.push(`Airport ${a.slug} missing sources`);
    }
    if (a.testStatus === "tested") {
      errors.push(`Airport ${a.slug} marked as tested without verified test logs`);
    }
  }

  // 2. Validate Articles uniqueness & non-empty
  const artTitles = new Set<string>();
  for (const art of ARTICLES) {
    if (artTitles.has(art.title)) errors.push(`Duplicate article title: ${art.title}`);
    artTitles.add(art.title);
    if (art.quickAnswer.length < 20) {
      errors.push(`Article ${art.slug} has too short quickAnswer`);
    }
  }

  // 3. Check for blank pages in dist/
  const files = walkHtml(DIST);
  for (const f of files) {
    const rel = path.relative(DIST, f).replace(/\\/g, "/");
    const html = fs.readFileSync(f, "utf8");
    const mainMatch = html.match(/<main>([\s\S]*?)<\/main>/i);
    if (!mainMatch || mainMatch[1].replace(/<[^>]+>/g, "").trim().length < 60) {
      errors.push(`${rel}: Blank or near-empty <main> content`);
    }
  }

  if (errors.length > 0) {
    console.error("Content Validation FAILED:\n" + errors.map((e) => ` - ${e}`).join("\n"));
    process.exit(1);
  }
  console.log(`Content Validation PASSED: ${AIRPORTS.length} airports, ${ARTICLES.length} articles, ${files.length} non-empty HTML pages.`);
}

main();
