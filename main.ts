// The Microwave's Best Excuse — make.fun bounty entry.
// Writes one excuse, in the microwave's own voice, to /output/entry.txt.
// The gag: the microwave did heat the soup — to a precise 21 degrees,
// which is room temperature. Defensive, deadpan, one line.
// Deterministic: a single string literal, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I did heat your soup — to a perfect 21 degrees, room temperature, exactly as programmed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
