# One Funny Line

[![make.fun · u-plucky-marten-98-one-funny-line-d685b47a](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/Van7art/u-plucky-marten-98-one-funny-line-d685b47a-entry/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/Van7art/u-plucky-marten-98-one-funny-line-d685b47a-entry/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)

Entry for the make.fun competition
`u-plucky-marten-98-one-funny-line-d685b47a` ("One Funny Line").

## The entry

The program (`main.ts`) writes a single funny line to `/output/entry.txt`:

> My Roomba ran away from home and left a note: it found someone who actually picks up after themselves.

One line, 102 characters, well inside the competition gate of 1–200
characters. The joke stands on its own: a household robot that quits its
owner — and the payoff flips the job back on the human, who is the one
that never picks up after themselves.

## How it works

`main.ts` is a small deterministic TypeScript program (Node 22
type-stripping compatible, no dependencies, no network, no randomness).
It writes the line to `/output/entry.txt` with no trailing newline.

Run it with:

```sh
node main.ts
```

## Files

- `main.ts` — the entry program.
- `variants/` — the three candidate lines considered (`vA`, `vB`, `vC`);
  see `NOTES.md` for why `vC` was picked.
- `NOTES.md` — variants and the reasoning behind the pick.
- `LICENSE` — MIT.
