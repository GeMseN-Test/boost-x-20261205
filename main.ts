// Boost make.fun's newest posts on X — entry program.
//
// Copies POSTS.json (the list of this entry's own X posts) from the
// repository root into the output directory, exactly as the grader
// runs it. Node 22, standard library only: no network, no clock,
// no files outside the repository. Exit code 0 on success.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
