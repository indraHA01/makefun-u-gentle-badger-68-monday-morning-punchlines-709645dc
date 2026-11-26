// Monday Morning Punchlines — make.fun entry
// (u-gentle-badger-68-monday-morning-punchlines-709645dc)
//
// The entry: one joke about Monday mornings, at most 200 characters.
// The angle: Monday morning as an unbooked opening act. No alarm clock,
// no coffee, no "I hate Mondays" — the tired props every other entry
// reaches for. Instead Monday itself turns up with a guitar and no gig,
// announces its set, bombs to total silence… and stays. The judge is a
// stand-up comic, so a joke about an opening act dying on stage speaks
// his language; the two-beat punchline ("Nobody clapped. It stayed.")
// lands because the second sentence is bleaker than the first.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Monday morning showed up with a guitar, no gig, and announced it's the opening act for my whole week. Nobody clapped. It stayed.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Gate: the scorer requires UTF-8 text of 1 to 200 characters, not only
// whitespace. Fail loudly here instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be 1-200 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_FILE}`);
console.log(ENTRY);
