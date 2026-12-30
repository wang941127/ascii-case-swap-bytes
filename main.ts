// Swap the case of every ASCII letter in the input text.
// The grader puts one test file in /input and expects the answer in
// /output under the same name. Working at the byte level keeps every
// non-ASCII character, byte-order mark and line ending exactly as it
// came in: only the bytes for a to z and A to Z change, each by
// flipping the one bit that separates the two cases.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// The one test file is the only .in file in /input; sorting keeps the
// choice the same on both graded runs even if the listing order moves.
const name = readdirSync("/input")
  .filter((file) => file.endsWith(".in"))
  .sort()[0];
const bytes = readFileSync("/input/" + name);

for (let i = 0; i < bytes.length; i++) {
  const byte = bytes[i];
  const isUpper = byte >= 65 && byte <= 90;
  const isLower = byte >= 97 && byte <= 122;
  if (isUpper || isLower) {
    bytes[i] = byte ^ 32;
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), bytes);
