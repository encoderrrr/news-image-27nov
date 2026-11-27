import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun news-image-20261127: copy the front page we drew
// (entry.png, in this repository) to the output directory the harness
// provides. Deterministic: the same bytes in, the same bytes out.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
mkdirSync(outDir, { recursive: true });

// Sanity-check the image before copying: it must be a PNG whose header
// declares 1024x1024, as the competition requires. Fail loudly rather
// than shipping a wrong file.
const src = join(here, "entry.png");
const bytes = readFileSync(src);
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}
copyFileSync(src, join(outDir, "entry.png"));
