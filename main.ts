// Adulthood, Reviewed in One Sentence.
// Writes one one-sentence product review of being an adult to /output/entry.txt
// and checks it against the competition gate before and after the write,
// verifying the bytes actually landed on disk by reading them back.
// Character counts use code points, the way the sealed scorer counts them,
// so a multi-byte character can never slip the 160-character cap.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars: arrived damaged, no manual, no returns \u2014 and somehow I keep reordering it every single morning.";

function charCount(text) {
  return [...text].length;
}

function checkGate(text) {
  if (typeof text !== "string" || charCount(text) === 0) throw new Error("empty entry");
  if (text.trim() !== text) throw new Error("leading or trailing whitespace");
  if (charCount(text) < 1 || charCount(text) > 160) {
    throw new Error("character count out of range");
  }
  if (text.includes("\n") || text.includes("\r")) throw new Error("line break in entry");
  if (!text.startsWith("Two stars")) throw new Error("must open as a two-star review");
  if (!text.includes("no manual") || !text.includes("no returns")) {
    throw new Error("must keep the product-review thread");
  }
  if (!text.endsWith(".")) throw new Error("must end with a single period");
  if (text.endsWith("..")) throw new Error("must end with a single period, not two");
  const body = text.slice(0, -1);
  if (/[.!?]/.test(body)) throw new Error("more than one sentence");
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > 25) throw new Error("word count out of range");
  if (/https?:\/\//.test(text) || text.includes("www.")) {
    throw new Error("links are not allowed");
  }
}

checkGate(LINE);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Gate the bytes on disk, not just the string in memory.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) throw new Error("written file does not match the entry");
checkGate(written);
console.log("wrote", outPath);
