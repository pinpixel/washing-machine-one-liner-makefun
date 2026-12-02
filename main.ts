import { mkdirSync, writeFileSync } from "node:fs";

// The funniest thing your washing machine would say, in its own voice:
// it has seen every laundry habit you pretend not to have.
const line =
  "You think I wash clothes. I keep secrets: the chair of 'not dirty yet' outfits, the hoodie worn nine days straight, and every sock that went in with a partner and came out single. I spin at 1,200 rpm and I remember everything.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
