// Grandpa's Funniest One-Liner entry.
// The joke: a birthday card whose $20 was spent on the stamps
// to mail it, signed off with grandmother's verdict.
import { mkdirSync, writeFileSync } from "node:fs";

const greeting = "Happy birthday.";
const confession =
  "I put $20 in this card, then took it out to buy stamps to mail it, so enjoy the card.";
const signoff = "Love, Grandpa.";
const verdict = "P.S. Your grandmother says I'm cheap.";
const line = `${greeting} ${confession} ${signoff} ${verdict}`;
if (line.length > 200) throw new Error("over the 200-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/200)`);
