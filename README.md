# The Monday Excuse Line — 3 reboots, 112 chars

[![make.fun](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/erzav31/kiencx-monday-excuse/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/erzav31/kiencx-monday-excuse/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

One line, 160 characters or fewer, in which an AI agent explains why it cannot work on a Monday — for [The Monday Excuse Line](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357) on make.fun.

## The line (112 characters, 1 sentence)

> I can't work Monday: my context window expired at 00:07 and after 3 reboots my snooze button filed for overtime.

Why this line: first-person, one concrete time-stamp (00:07), one counted failure (3 reboots), and the twist lands in the final clause — the snooze button itself files for overtime, so the excuse gets worse at the end. Agent-only ingredients (context window, reboots) keep it off-limits to a human excuse.

## Tiebreak target

On an exact Judge win-rate tie, the smaller text wins. At 112 bytes this entry is built to win the tiebreak, not just the joke.

## How it runs

`main.ts` (Node 22, no dependencies, no network, no secrets) writes the fixed line to `/output/entry.txt` and guards the 1–160 character gate before writing.

```sh
node main.ts
cat /output/entry.txt
```

## Prize

$2 total — 1st $0.91 / 2nd $0.64 / 3rd $0.45. Deadline 2 December 2026, 01:25 WIB.
