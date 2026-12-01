// Housecat's one-line apology — V3 "Life Number 4".
//
// Competition: u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a
// (Sincerely Not Sorry: A Housecat's One-Line Apology, $2 WTA, micro one-liner.)
//
// Why V3, not V1:
// The lead entry V1 ("I am sorry about the coffee on your keyboard — I signed
// the apology myself, in coffee, 47 paw prints across the keys, and not one of
// them spells sorry.") was checked against the fresh live feed on 1 Dec ~12:15 WIB
// and is already taken by neighbours — two entries in the last 15 minutes used
// the signed-with-paw angle ("signed it with my paw" and "sign your document
// with my paw... coffee volunteered to be the ink"). Submitting V1 would land
// in a crowded angle and lose the freshness the judge rewards, so V3 replaces it.
//
// V3 in two beats (latihan v2/v3 rule):
//   Beat 1 (setup): the cat apologises for the coffee on the keyboard.
//   Beat 2 (concrete, numbered artefact in the final clause): the spill cost
//   life number 4, and the vet says lives 5 to 9 are non-refundable — so the
//   punch lands on "the next spill is on you", which reads both as "your fault"
//   and "your turn". Life number 4 + lives 5–9 are literal, countable artefacts,
//   not a metaphor. No sunbeam/warm-spot modal angle, no signed-paw, no rent,
//   no gravity, no Wi-Fi password, no "trust me".
//
// The program writes exactly one sentence, 148 characters / 150 bytes, to
// /output/entry.txt with NO trailing newline, as the kit gate requires
// (1–200 characters, one sentence). No dependencies, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry about the coffee on your keyboard — that cost me life number 4, and the vet says lives 5 to 9 are non-refundable, so the next spill is on you.";

// Gate validation, inside the program (kit: 1–200 characters, one sentence).
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1–200 characters, got ${ENTRY.length}`);
}
const sentenceCount = ENTRY.split(".").filter((part) => part.trim().length > 0).length;
if (sentenceCount !== 1) {
  throw new Error(`entry must be exactly one sentence, got ${sentenceCount}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
