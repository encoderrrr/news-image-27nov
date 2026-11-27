# news-image-20261127 — The World Today

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/encoderrrr/news-image-27nov/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/encoderrrr/news-image-27nov/reward.svg)](https://make.fun/bounty/news-image-20261127)

Entry for the [make.fun bounty "Sum up 27 November's world news in one image"](https://make.fun/bounty/news-image-20261127).

## The image

A newspaper front page — **THE WORLD TODAY, Friday 27 November 2026** — drawn
entirely in code with PIL (`compose.py`). No external images, no photographs.

- **Lead:** Mines strike tankers in the Strait of Hormuz — Iran says two oil
  tankers hit naval mines near Oman's Khasab port; Brent crude surged past
  $91. A day earlier a drone attack on Kuwait killed two Italian technicians;
  Kuwait blames Iran, which calls it "suspicious" and denies any role.
- **Zelenskyy warns of new Russian strike** — Russia is preparing a new mass
  strike, Kyiv said; Trump pressed Putin to pull back.
- **New Zealand coalition one seat short** — 65 of 130 seats; Luxon must deal
  with the centrist Opportunity party.
- **Thanksgiving storms cut power to a million** — nearly a million US homes
  without power; more than 400 flights cancelled.
- **Also today:** Kim expands North Korea's nuclear drive; De Cos to lead the
  ECB; Ebola passes 12,000 cases in Congo; 13 soldiers killed in Niger; AFP
  hit by cyberattack; Argentina bans money-printing.

Every headline and fact was verified against Reuters, Al Jazeera, AP, AFP and
KCNA reporting of 27 November 2026.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` after checking the file is a 1024×1024 PNG.
The program runs twice and writes the same bytes both times.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`compose.py` regenerates `entry.png` from scratch if needed.
