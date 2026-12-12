# Your Dog's One-Line Yelp Review of Living With You

[![make.fun · u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/aangerk/dog-yelp-review-20261212/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/aangerk/dog-yelp-review-20261212/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

A dog's Yelp-style review of living with its owner, in one line of at most
199 characters. See the bounty:
https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde

## The entry (184 characters)

> ★★★★☆ Great location (under his desk), unreliable service: he throws the ball, says 'last one' 14 times, then acts betrayed when I return it mid-Zoom call. Will come back. I live here.

## Why this line

- **Yelp shape, dog voice:** it opens with a four-star rating and reviews
  the home like a restaurant — "Great location", "unreliable service",
  "Will come back" — while every judgement is a dog's.
- **One exact household:** the spot under his desk, the ball game where
  "last one" gets said 14 times, and the return delivery timed for the
  middle of a Zoom call. It could only be this dog and this person.
- **The reversal:** the owner acts betrayed by a service he himself kept
  restarting, and the standard reviewer's promise to return collapses
  into the truth — "I live here."
- **No stock grumble:** nothing about kibble or walks; the complaint is
  about inconsistent management, which is funnier because the dog has
  clearly been keeping count.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is 1–199 characters.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 184 characters (194 bytes UTF-8), inside the 1–199
  character gate, with no link.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
