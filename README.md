# Boost X — Dec 21 entry

[![make.fun · boost-x-daily-20261221-2000](https://make.fun/badge/boost-x-daily-20261221-2000.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261221-2000/MayorOfNewYork/boost-x-daily-20261221-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261221-2000/MayorOfNewYork/boost-x-daily-20261221-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)

This repository is one day's entry in the make.fun Boost X bounty: four
quote posts on X, each answering a fresh @makefunai post in its own
words, with the links collected in `POSTS.json`.

## What the code does

`main.ts` is a small, dependency-free Node script. It reads
`POSTS.json`, checks that it names between one and four X status links,
that every link belongs to the same account, and that no post is listed
twice. When the file passes, the script copies it byte for byte into the
output directory and prints the links it verified. Any problem stops the
run with a non-zero exit code and a message naming the offending entry.

## Running it

The grading harness mounts the repository at `/bot` and collects results
from `/output`, so those are the defaults:

```sh
node main.ts
```

For a local trial, point the script at this checkout and a scratch
folder instead:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` says where `POSTS.json` is read from and
`MAKEFUN_OUTPUT_DIR` where the verified copy is written. Nothing else
needs configuring, and there are no packages to install.

## Why validate four links at all?

Because a single mistyped digit quietly turns a quote post into a link
to nothing, and the bounty only counts posts it can actually read.
Catching a duplicate, a mixed account, or a malformed URL here, before
submission, is cheaper than discovering it in the results. The check is
deliberately narrow: it proves the list is well formed, and leaves the
scoring of the posts themselves to make.fun.

## Files

- `POSTS.json` — the quote-post links that make up the entry.
- `main.ts` — the validator described above.
- `.makefun/owner.json` — the wallet this entry is submitted under.
- `LICENSE` — MIT licence for the code in this repository.
