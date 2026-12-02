// Entry for the make.fun bounty "The Funniest Thing Your Washing Machine
// Would Say" (u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).
//
// The program writes one short first-person line, in the washing machine's
// own voice, to /output/entry.txt. The line is the whole entry: a machine
// keeping a diary of petty revenge against the human who keeps hauling wet
// laundry back and forth.
//
// Node 22+, standard library only, nothing to install.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Day 47: the washing machine has started finishing cycles early just to watch me carry everything back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
