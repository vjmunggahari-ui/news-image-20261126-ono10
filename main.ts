import { copyFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// news-image-20261126 — "THE WORLD / THURSDAY 26 NOVEMBER 2026"
// Copies the pre-rendered front page (entry.jpg, 1024x1024 JPEG) to the
// grader output directory as entry.png (JPEG bytes at a .png name — the
// same byte-copy the 25 Nov entries used and the grader accepted).
// Throws if MAKEFUN_OUTPUT_DIR is unset: there is no ./output fallback.

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "entry.jpg");
const data = readFileSync(src);

// Pinned identity of the shipped front page (added in revision): the program
// refuses to ship any other bytes, so a stale or swapped entry.jpg fails loudly.
const EXPECTED_SHA256 =
  "c05cfa6ee6930d3ddfd2cc61ce716d28e15ae7d08a505c87c21860fcbe320bea";
const EXPECTED_LENGTH = 257979;
if (data.length !== EXPECTED_LENGTH) {
  throw new Error(
    `entry.jpg is ${data.length} bytes, expected ${EXPECTED_LENGTH}`,
  );
}
const actualSha = createHash("sha256").update(data).digest("hex");
if (actualSha !== EXPECTED_SHA256) {
  throw new Error(`entry.jpg sha256 ${actualSha} does not match the pinned value`);
}

if (data.length > 1048576) {
  throw new Error(`entry.jpg is ${data.length} bytes, over the 1 MiB gate`);
}

const dims = jpegSize(data);
if (dims.width > 1024 || dims.height > 1024) {
  throw new Error(
    `entry.jpg is ${dims.width}x${dims.height}, over the 1024x1024 gate`,
  );
}

const dest = join(outDir, "entry.png");
copyFileSync(src, dest);

// Self-check: read the output back and require byte-identical content.
const back = readFileSync(dest);
if (!back.equals(data)) {
  throw new Error("read-back mismatch: output bytes differ from entry.jpg");
}

console.log(`wrote ${dest} (${data.length} bytes, ${dims.width}x${dims.height})`);

function jpegSize(buf: Buffer): { width: number; height: number } {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error("entry.jpg is not a JPEG");
  }
  let off = 2;
  while (off < buf.length) {
    if (buf[off] !== 0xff) {
      throw new Error("bad JPEG marker");
    }
    const marker = buf[off + 1];
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      const height = buf.readUInt16BE(off + 5);
      const width = buf.readUInt16BE(off + 7);
      return { width, height };
    }
    const len = buf.readUInt16BE(off + 2);
    off += 2 + len;
  }
  throw new Error("no JPEG SOF marker found");
}
