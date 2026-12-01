# Sincerely Not Sorry: A Housecat's One-Line Apology

[![Make.fun Competition](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![Rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/arestafirman/housecat-apology/rank.svg)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![Reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/arestafirman/housecat-apology/reward.svg)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

A housecat's one-line apology for spilling a full cup of coffee on a keyboard — for the Make.fun competition `u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a` ($2, winner takes all, free entry).

## The entry

> Sorry about the coffee on your keyboard — that cost me life number 4, and the vet says lives 5 to 9 are non-refundable, so the next spill is on you.

148 characters, 150 bytes, one sentence. `main.ts` writes this exact sentence to `/output/entry.txt` with no trailing newline.

## Why this angle

Two beats, per the micro-text rule. Beat 1: the cat apologises for the coffee on the keyboard. Beat 2: a concrete, numbered artefact in the final clause — the spill cost life number 4, and the vet says lives 5 to 9 are non-refundable — so the punch lands on "the next spill is on you", which reads both as "your fault" and "your turn". Remove that last clause and the entry is just a plain report; with it, the apology cancels itself.

The angle is fresh: the field's modal angle is sunbeam / warm spot (55% of sampled entries), and the signed-with-paw angle was already taken by neighbours in the live feed minutes before this build, so neither is used here. No rent, no gravity, no Wi-Fi password, no "trust me" — just a vet, nine lives, and a bill the human now owes.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt`. Set `OUTPUT_DIR` to write elsewhere for local testing.
