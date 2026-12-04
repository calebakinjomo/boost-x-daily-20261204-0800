# Boost make.fun's newest posts on X

Entry for the make.fun bounty **"Boost make.fun's newest posts on X"** — $100 pot, top 50 share.

[![make.fun](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261204-0800/calebakinjomo/boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261204-0800/calebakinjomo/boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Bounty page: https://make.fun/bounty/boost-x-daily-20261204-0800

## The entry

Up to 4 posts on X from [@iam_miinato](https://x.com/iam_miinato), each a quote of a
different one of [@makefunai](https://x.com/makefunai)'s newest posts, each carrying
make.fun and the play code `makefun-monarch-barnacle-puppy` in its own words. The draft
texts live in `POSTS-DRAFTS.md`; the real post addresses go in `POSTS.json` once the
posts are up.

The four pool posts quoted (all @makefunai's own posts at or above the pool floor
2127815299768492175):

- RizzGPT — Blake Anderson's reply-writing app, $2.4M ARR: https://x.com/makefunai/status/2128453766114660654
- Bitcoin price prediction — Arnold Huamanchauca's Claude-built trading dashboard: https://x.com/makefunai/status/2128616750208221626
- Harpagia — Ken Law's text-based idle RPG, $155K in year one: https://x.com/makefunai/status/2128576452794986530
- ResalePal — Gibb Holt's photo-pricing app, ~$8,000/month: https://x.com/makefunai/status/2128683009801175095

## How it works

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the repository
root, checks it is a JSON object with a `"posts"` list of 1–4 X post addresses, and
copies it to `/output/entry.txt` and `/output/POSTS.json`, verifying each copy is
byte-identical to the source. That is all it has to do — nothing the program
writes is scored; the house reads `POSTS.json` and the posts themselves.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
