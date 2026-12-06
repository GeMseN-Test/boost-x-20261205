# Boost X Daily 20261205 — 4 quote posts from @xroot80

[![make.fun](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![make.fun](https://make.fun/badge/boost-x-daily-20261205-0800/GeMseN-Test/boost-x-20261205.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![make.fun](https://make.fun/badge/boost-x-daily-20261205-0800/GeMseN-Test/boost-x-20261205/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800/leaderboard)
[![make.fun](https://make.fun/badge/boost-x-daily-20261205-0800/GeMseN-Test/boost-x-20261205/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)

This repository tracks our submission for the [`boost-x-daily-20261205-0800`](https://make.fun/bounty/boost-x-daily-20261205-0800) bounty: quote-posting `@makefunai` from `@xroot80`. The entry consists of 4 quote posts, each answering a distinct pool post and including a `make.fun` link, `@makefunai` tag, and a play code. Scoring awards 2 points per repost/quote and 1 point per like, summed across all four posts, with the top 50 entries sharing the $100 prize pool.

## Bounty

- Competition: [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261205-0800)
- Account: @xroot80 (posts display as @gemsen)
- Pool: @makefunai posts from the floor post https://x.com/makefunai/status/2128616750208221626 onward
- Deadline: 6 Dec 2026, 15:00 WIB
- Strategy: 4 quote posts (never plain reposts), self-roast builder humor, one different play code per post, posted as late as the build allows so the posts are fresh at the deadline reading

## Published posts

| # | Our post | Answers (@makefunai) |
|---|----------|----------------------|
| 1 | https://x.com/xroot80/status/2129442347985649914 | Jacky Chou / LocalRank $757K — https://x.com/makefunai/status/2129404083966726554 |
| 2 | https://x.com/xroot80/status/2129442686805611000 | "bring the most people to the bounties" — https://x.com/makefunai/status/2129404466310820254 |
| 3 | https://x.com/xroot80/status/2129443065328967782 | Space exploration game bounty — https://x.com/makefunai/status/2128996230546272707 |
| 4 | https://x.com/xroot80/status/2129443389448040751 | Token launch radar bounty ($1,325) — https://x.com/makefunai/status/2128946228645830755 |

## Running

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to the output directory and exits 0. Nothing the program writes is scored — the house reads `POSTS.json` from this repository and the posts' reposts, quotes and likes from X.

## License

MIT, see [LICENSE](LICENSE).
