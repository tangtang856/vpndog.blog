import fs from "node:fs";
import path from "node:path";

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
  const files = walkHtml(DIST);
  const errors: string[] = [];
  let checkedLinks = 0;

  for (const f of files) {
    const rel = path.relative(DIST, f).replace(/\\/g, "/");
    const html = fs.readFileSync(f, "utf8");
    const dir = path.dirname(f);

    // Check href & src attributes (excluding canonical/og/external http/https/#)
    const attrMatches = [...html.matchAll(/<(?:a|link|script|img)\b[^>]*?\b(?:href|src)="([^"]+)"/gi)];
    for (const m of attrMatches) {
      const fullTag = m[0];
      const target = m[1].trim();
      if (/^https?:\/\//i.test(target) || target.startsWith("#") || target.startsWith("mailto:")) {
        continue;
      }
      // Strictly forbid root-absolute paths starting with "/" for local assets and links
      if (target.startsWith("/")) {
        errors.push(`${rel}: Forbidden root-absolute path "${target}" in ${fullTag.slice(0, 60)}`);
        continue;
      }
      const cleanTarget = target.split("#")[0].split("?")[0];
      if (!cleanTarget) continue;

      const resolved = path.resolve(dir, cleanTarget);
      if (!fs.existsSync(resolved)) {
        errors.push(`${rel}: Broken relative link/asset "${target}" -> ${path.relative(DIST, resolved)}`);
      }
      checkedLinks++;
    }
  }

  if (errors.length > 0) {
    console.error("Link Check FAILED:\n" + errors.map((e) => ` - ${e}`).join("\n"));
    process.exit(1);
  }
  console.log(`Link Check PASSED: ${checkedLinks} relative links/assets verified across ${files.length} HTML files (0 root-absolute paths, 0 broken links).`);
}

main();
