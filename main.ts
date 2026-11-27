// Doppio poster entry: hand POST.json (the X post address) to the grader.
//
// This program does exactly one thing: read POST.json from the repository
// root, check that it parses as JSON and names a url string, then copy
// those same bytes to the output directory the harness mounts
// ($MAKEFUN_OUTPUT_DIR, falling back to /output). It creates the output
// directory when it is missing, and never touches the directory's own
// permissions. Nothing about the post is decided here — the house reads
// the post itself from X and scores its public engagement.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const postPath = join(repoRoot, "POST.json");

const raw = readFileSync(postPath, "utf8");

let post: unknown;
try {
  post = JSON.parse(raw);
} catch {
  throw new Error("POST.json does not parse as JSON");
}
if (typeof post !== "object" || post === null) {
  throw new Error("POST.json must be a JSON object");
}
const url = (post as { url?: unknown }).url;
if (typeof url !== "string" || url.length === 0) {
  throw new Error("POST.json must name a url string");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), raw);
console.log(`wrote POST.json for ${url}`);
