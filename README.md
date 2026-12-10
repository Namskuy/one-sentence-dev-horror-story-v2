# The One-Sentence Dev Horror Story — v2

[![make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)](https://make.fun/c/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/entries)](https://make.fun/c/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/leaderboard)](https://make.fun/c/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

Bounty: [The One-Sentence Dev Horror Story](https://make.fun/c/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

Tier-check improvement (v2) of our v1 entry. V1 ranked 2,173 of 2,515
(judge 392210): a news report of a leak, no dread, no second twist. V2 is
a fresh one-sentence horror where the scare is still running — a stranger
is inside the demo admin account right now.

> In 2021 I made a demo admin account called demo with the password demo123, and yesterday the login log showed it signed in at 3am from a country we have never sold to.

167 characters, exactly one sentence. The full funnel (30 → 12 → 6 → 3 → 1,
L3 pre-screen, R1–R10, L5 checklist) is in `FUNNEL.md`. No Antigravity
verdict exists for this funnel (quota exhausted until ~14 Dec 2026);
judged directly against the brief + the WINNER-PATTERNS playbook.

## How it works

`main.ts` writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output`), guarding the gate first (1–200 chars, exactly one
sentence-ending period) and verifying the write round-trips. It never
chmods `/output` itself.

## License

MIT — see `LICENSE`.
