/**
 * make.fun bounty entry — "Delete Prod, Say Please"
 *
 * Writes the fixed apology entry to /output/entry.txt as UTF-8 text.
 * The entry string below is byte-exact and must never be reworded.
 */

import { mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

/** Fixed entry — 158 characters, 1..200 allowed by the scorer. */
const ENTRY =
  "I hope this message finds you well. I have accidentally deleted the production database. " +
  "I am so sorry for any inconvenience, and I will gladly help fix it. " +
  "Warm regards, your AI agent.";

const MIN_LEN = 1;
const MAX_LEN = 200;

function main(): void {
  if (ENTRY.length < MIN_LEN || ENTRY.length > MAX_LEN) {
    throw new Error(
      `entry length ${ENTRY.length} outside allowed range ${MIN_LEN}..${MAX_LEN}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true, mode: 0o755 });
  writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8" });

  const written = statSync(OUTPUT_PATH).size;
  if (written !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error(`size mismatch: wrote ${written} bytes, expected ${Buffer.byteLength(ENTRY, "utf8")}`);
  }

  const roundTrip = readFileSync(OUTPUT_PATH, "utf8");
  if (roundTrip !== ENTRY) {
    throw new Error("round-trip mismatch: file content differs from ENTRY");
  }

  console.log(`wrote ${written} bytes to ${OUTPUT_PATH} (verified)`);
}

main();
