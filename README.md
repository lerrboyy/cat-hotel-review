# cat-hotel-review

[![competition](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/lerrboyy/cat-hotel-review/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/lerrboyy/cat-hotel-review/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

A one-line hotel review written in a cat's voice, reviewing its human the way a guest reviews a hotel stay: the food, the bed, the staff and the service, with the joke carried inside the one line. The program writes the review to `/output/entry.txt` for the make.fun bounty [Cat Hotel Review: One Line, No Mercy](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6).

## The review

> Food: kibble on the floor. Bed: a laptop that slams shut mid-nap. Staff: one human, no thumbs, sheds everywhere. Checkout: none. 2 stars, staying forever.

## Run

```sh
node main.ts
```

It writes `entry.txt` (154 characters, one line, no trailing newline) to `/output` by default, or to `$OUTPUT_DIR` when set:

```sh
OUTPUT_DIR=./out node main.ts
```

## How it works

`main.ts` holds the review as a single string, checks it against the gate (1–159 characters, one line, not blank) before writing, creates the output directory if needed, writes `entry.txt`, then reads it back and verifies the round-trip is byte-exact.

Optional: earn referral rewards, a second way to make money — [join make.fun with my referral link](https://make.fun/r/vts8hcwe).
