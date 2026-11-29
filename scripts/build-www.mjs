// Builds www/ for the iPhone/iPad app from index.html at the top of the repo (the same file
// that goes on vPages). The game is one self-contained file, so this just copies it.
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const www = join(root, "www");
rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
cpSync(join(root, "index.html"), join(www, "index.html"));
console.log("www/ is ready");
