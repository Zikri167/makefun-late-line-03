import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "I paid my alarm in 9-minute snoozes; the last installment came due at 8:41.";
const outputPath = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(message);
}

const characterCount = [...line].length;
if (characterCount < 1 || characterCount > 140) {
  fail(`entry must be 1-140 characters, got ${characterCount}`);
}
if (line.trim().length === 0) {
  fail("entry must not be only whitespace");
}
if (/[\r\n]/.test(line)) {
  fail("entry must be a single line");
}
if (line !== line.trim()) {
  fail("entry must not have leading or trailing whitespace");
}
if (!/\b\d{1,2}:\d{2}\b/.test(line)) {
  fail("entry must land on a specific clock time");
}

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, line, "utf8");

const written = readFileSync(outputPath, "utf8");
if (written !== line) {
  fail("written entry does not match the intended line");
}
if (written.endsWith("\n") || written.endsWith("\r")) {
  fail("entry must not end with a newline");
}

const byteCount = Buffer.byteLength(written, "utf8");
console.log(`wrote ${outputPath}`);
console.log(`characters: ${characterCount}`);
console.log(`bytes: ${byteCount}`);
console.log(`lines: ${written.split(/\r\n|\r|\n/).length}`);
console.log(`entry: ${written}`);
