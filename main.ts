// Adulthood, Reviewed in One Sentence.
// Writes one one-sentence product review of being an adult to /output/entry.txt
// and checks it against the competition gate before and after the write.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars: arrived damaged, no manual, no returns \u2014 and somehow I keep reordering it every single morning.";

function checkGate(text) {
  if (typeof text !== "string" || text.length === 0) throw new Error("empty entry");
  if (text.trim() !== text) throw new Error("leading or trailing whitespace");
  if (text.length < 1 || text.length > 160) throw new Error("character count out of range");
  if (text.includes("\n") || text.includes("\r")) throw new Error("line break in entry");
  if (!text.startsWith("Two stars")) throw new Error("must open as a two-star review");
  if (!text.includes("no manual") || !text.includes("no returns")) {
    throw new Error("must keep the product-review thread");
  }
  if (!text.endsWith(".")) throw new Error("must end with a single period");
  if (text.slice(0, -1).includes(".")) throw new Error("more than one sentence");
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > 25) throw new Error("more than 25 words");
  if (/https?:\/\//.test(text)) throw new Error("links are not allowed");
}

checkGate(LINE);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

checkGate(LINE);
console.log("wrote", outPath);
