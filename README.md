# Boost make.fun's newest posts on X — boost-x-daily-20261201-0600

[![make.fun](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261201-0600/Flowjack94/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261201-0600/Flowjack94/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Entry for the [make.fun](https://make.fun) bounty
[boost-x-daily-20261201-0600](https://make.fun/bounty/boost-x-daily-20261201-0600):
up to 4 posts on X, each quoting or replying to a different @makefunai post
from the pool, all from one public account (@fasani94). Places go by the
score — 2 points per repost, 2 per quote, 1 per like, summed over all the
posts — and the top 50 share $100.

## How it works

- The pool is every @makefunai post with an id at or above the floor post
  [2127044154693984262](https://x.com/makefunai/status/2127044154693984262)
  (posted 29 Nov 2026). New @makefunai posts join the pool as they are made.
- Each of our posts quotes (Repost → Quote) one different pool post, in its
  own words, carrying `make.fun` and the play code
  `makefun-chisel-carrot-lamp`.
- The same account also likes each @makefunai post it answers, and keeps the
  like until the results are out — the house refuses an entry without it.
- `POSTS.json` lists the posts' addresses; `main.ts` (Node 22, standard
  library only) validates the list and copies it byte-identical to the
  output directory. Nothing the program writes is scored.

## Posts

| # | @makefunai post answered | Our post | Status |
|---|--------------------------|----------|--------|
| 1 | [2127044154693984262](https://x.com/makefunai/status/2127044154693984262) — Kolbo.AI hits $1M ARR | [2127999875828834383](https://x.com/fasani94/status/2127999875828834383) | Posted 2 Dec 12:34 WIB, verified |
| 2 | [2127627216611860688](https://x.com/makefunai/status/2127627216611860688) — Dialed: 50M+ plays, $10K+/month from ads | [2128000275302781185](https://x.com/fasani94/status/2128000275302781185) | Posted 2 Dec 12:36 WIB, verified |
| 3 | [2127569594709884952](https://x.com/makefunai/status/2127569594709884952) — CiteSure sold to Jenni AI for $375K | [2128000754627838156](https://x.com/fasani94/status/2128000754627838156) | Posted 2 Dec 12:38 WIB, verified |
| 4 | [2127627469419401569](https://x.com/makefunai/status/2127627469419401569) — Dialed follow-up: best game, any genre | [2128001031779090888](https://x.com/fasani94/status/2128001031779090888) | Posted 2 Dec 12:39 WIB, verified |

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Exits 0 and writes `out/POSTS.json` byte-identical to `POSTS.json` when the
list is valid (1–4 real X status URLs); exits 1 on a placeholder or a
malformed list.

## Bounty

- Competition: boost-x-daily-20261201-0600 (Growth, $100, 50 places)
- Opens: 1 Dec 2026 13:00 WIB — Deadline: 2 Dec 2026 13:00 WIB
- Entrant: @flowjack94 on make.fun; posts from @fasani94 on X
