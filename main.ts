// Send X to @hammsyyh_ — entry program (Node 22, standard library only).
// It copies POST.json from the repository root to /output/POST.json, where
// the gate reads it. That is all the program has to do. The entry is the
// post itself: a short video about following @hammsyyh_ for AI agents,
// Web3 and crypto insights, posted natively on X from a public account with
// the text the rules ask for. POST.json names the post, and the house reads
// the post's counts from X. Nothing this program writes about the post counts.
//
// POST.json ships with a placeholder address until the user posts the video
// and sends back the real post URL; the placeholder as it stands is refused
// by the gate on purpose. Replace it with the real address before submitting.
//
// Local run, the way the grader does it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
// Fail fast on a malformed POST.json instead of copying a broken file:
// the gate refuses anything that does not parse as {"url": "..."}.
const post = JSON.parse(readFileSync(join(BOT_DIR, "POST.json"), "utf8"));
if (typeof post !== "object" || post === null || typeof post.url !== "string") {
  console.error("POST.json must be a JSON object with a string url field");
  process.exit(1);
}
try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
