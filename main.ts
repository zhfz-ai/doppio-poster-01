// Doppio poster entry: hand POST.json (the X post's address) to the grader.
//
// The post itself is the entry — the house reads it through FxTwitter — so
// this program does one small job: copy POST.json byte-for-byte into the
// output directory. It never edits, reformats, or re-encodes the file.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = fileURLToPath(new URL(".", import.meta.url));
const POST_FILE = "POST.json";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Parse the raw bytes of POST.json and return the post URL it names.
// Throws a plain Error with a readable message when anything is off.
function validatePost(raw: Buffer): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    throw new Error("POST.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error('POST.json must be a JSON object with a "url" field');
  }
  const url = (parsed as Record<string, unknown>).url;
  if (typeof url !== "string" || !url.startsWith("https://")) {
    throw new Error('POST.json must name a "url" string starting with https://');
  }
  // The house only accepts a real post address: an x.com / twitter.com
  // status link (plain or /i/web/status form, www./mobile. allowed, and a
  // query or fragment after it is read past). Anything else is refused at
  // the gate, so fail loudly here instead of submitting a dead entry.
  const STATUS_URL =
    /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([^/]+\/status\/\d+|i\/web\/status\/\d+)([?#].*)?$/;
  if (!STATUS_URL.test(url)) {
    throw new Error(
      'POST.json "url" must be an x.com/twitter.com status link ' +
        "(https://x.com/<handle>/status/<id>), got: " + url,
    );
  }
  return url;
}

async function main(): Promise<void> {
  const raw = await readFile(join(REPO_ROOT, POST_FILE));
  const url = validatePost(raw);
  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(join(OUTPUT_DIR, POST_FILE), raw);
  console.log(`handed in post ${url}`);
}

main().catch((err: unknown) => {
  console.error(`error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
