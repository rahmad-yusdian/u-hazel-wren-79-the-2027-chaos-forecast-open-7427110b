// The 2027 Chaos Forecast Open — make.fun bounty entry by @rahmad-yusdian.
// Writes a single original one-line forecast (max 140 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "March 2027: the food bank queue stretches past the shuttered warehouse where the people in it used to work \u2014 bread up 40%, wages gone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Verify the write: read the file back and refuse to report success
// unless its bytes are exactly the entry validated above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("Wrote entry.txt but its content differs from ENTRY.");
}
console.log(ENTRY);
