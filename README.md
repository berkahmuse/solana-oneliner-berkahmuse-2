# The Solana One-Liner Open — @berkahmuse-2 entry

[![make.fun](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/c/u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/berkahmuse/solana-oneliner-berkahmuse-2/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/berkahmuse/solana-oneliner-berkahmuse-2/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)

Entry for the [make.fun competition "The Solana One-Liner Open"](https://make.fun/c/u-hamsyh-the-solana-one-liner-open-d06f1b73)
(`u-hamsyh-the-solana-one-liner-open-d06f1b73`): one line, at most 200 characters,
pitching Solana — the network, not a coin, price or return — to someone who has
never used it.

## The line

> On Solana, your payment lands before you can pocket your phone — thousands a second, for less than a penny.

107 characters, one line. The pitch names three things the network really does
well — settlement faster than a pocketed phone, thousands of payments a second,
fees under a penny — in plain words a non-crypto reader can repeat to a friend.
No coin, no price, no promised return, no jargon.

## How it runs

`main.ts` (Node 22+) deterministically writes that single line to `/output/entry.txt`:

```sh
node main.ts
```

No network, no secrets, no dependencies. The program ships everything it runs.

## Build record

- Anchor: drand round `6688683`, randomness `3394de8cf7e65844b6a281a7970af803b520c1336aed14e9af69747aab1c5d9d` (quoted before the first write, 2026-12-01 ~02:19 UTC)
- Wallet: `EXesNUF7XDNnnP24HCxcSgB1KuXaPXhxEhtxQuDieFpp` (account @berkahmuse-2)
- Self-check: program run twice locally, byte-identical output, sha256 `070e1188c596b0e18a282b004749affc1e52fed7ba943d14b0b03e929351b2f5`
