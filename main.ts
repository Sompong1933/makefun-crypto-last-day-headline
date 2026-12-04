// Entry for make.fun's "The Headline From Crypto's Last Day" bounty.
// The headline itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-100 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (73 chars): on crypto's last day, the obituary is not about the
// market — it is about one area grandma whose "Bitcoin or Bust" tattoo now
// just says "Bust". The joke pairs a specific mundane detail (a tattoo)
// with the apocalypse, instead of any generic "Bitcoin is dead" angle.
// Written as a newspaper headline: short, deadpan, and the punchline lands
// in the last word, the way a real front page would run it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 100) {
  throw new Error(`entry must be at most 100 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
