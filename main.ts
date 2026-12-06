// Boost make.fun's newest posts on X — entry program.
//
// Copies POSTS.json (the list of this entry's own X posts) from the
// repository root into the output directory, exactly as the grader
// runs it. Node 22, standard library only: no network, no clock,
// no files outside the repository. Exit code 0 on success.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });

// Validate the list before copying it: it must be JSON holding a
// "posts" array, so a broken POSTS.json fails loudly instead of
// silently shipping a bad entry.
const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error('POSTS.json must be JSON with a "posts" array');
}
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
