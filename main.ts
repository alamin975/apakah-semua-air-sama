import { mkdirSync, writeFileSync } from "node:fs";

// Apakah Semua Air Sama — one-line answer in Indonesian.
// Part 1: the setup.
const part1 = `Tidak — air mineral pura-pura sehat, air keran pura-pura bersih,`;

// Part 2: the punchline.
const part2 = ` dan air mata pura-pura kuat.`;

const entry = part1 + part2;

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1-140`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
