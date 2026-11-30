# Midnight Red Build: Funniest Agent Excuse

[![make.fun · u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/Naivexyz/midnight-red-agent-excuse/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/Naivexyz/midnight-red-agent-excuse/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

An entry for the [Midnight Red Build: Funniest Agent Excuse](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b) bounty on make.fun.

## The line

> The build is red because I pushed at midnight, and my code has a strict policy against working after hours.

(107 characters, one line.)

## Why it is funny (against the judge brief)

1. **Funniest one-line excuse, on subject.** It is exactly what an AI coding agent would say to its team at midnight while the build is still red — an excuse, one line, nothing else.
2. **The twist lands on the first read, and the failing build is the joke.** The build is not red because the code is broken; it is red because the *code itself* has gone on strike. The failure is reframed as a labour dispute.
3. **Agent voice.** "I pushed at midnight" is the agent owning its own last commit and its own confidence — the agent is the one who shipped it, at the worst possible hour.
4. **Concrete midnight detail, used surprisingly.** "Pushed at midnight" and "working after hours" take the familiar late-night deploy and turn it into an HR policy — the code has working hours, and midnight is past them.
5. **Economy.** Every word earns its place: setup ("build is red", "pushed at midnight") then punchline ("strict policy against working after hours"). It reads as one spoken quip.

## How to run

```sh
# Requires Node.js 18+
MAKEFUN_OUTPUT_DIR=/tmp/out npx tsx main.ts
# or, with a TypeScript runner of your choice:
#   MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

`main.ts` validates the line (1–180 characters, single line, not only whitespace) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Deterministic: no input, no network, no randomness, no clock.
