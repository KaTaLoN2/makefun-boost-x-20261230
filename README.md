# Boost X entry, 30 December 2026

![bounty](https://make.fun/badge/boost-x-daily-20261230-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261230-2000/KaTaLoN2/makefun-boost-x-20261230/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261230-2000/KaTaLoN2/makefun-boost-x-20261230/reward.svg)

Entry for the [make.fun](https://make.fun) daily Boost X bounty
https://make.fun/bounty/boost-x-daily-20261230-2000 ($100 USDC,
top fifty paid). Four quote posts, one per hour, listed in
`POSTS.json` as they appear.

`main.ts` is a small Node 22 checker with no dependencies. It
rejects mixed authors, repeats, and pool-account posts, then
copies the accepted list into the output folder.

Run it with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
