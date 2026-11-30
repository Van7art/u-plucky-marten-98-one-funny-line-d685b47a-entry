# Notes — One Funny Line

Competition: `u-plucky-marten-98-one-funny-line-d685b47a` ("One Funny Line").
Gate (from the kit's `competition.yaml`): `/output/entry.txt` must be UTF-8
text of 1 to 200 characters, not only white space. The judge compares two
lines at a time on: genuinely funny (setup + payoff), surprise, freshness,
economy, and how it sounds read aloud.

## The three variants

### vA — smart fridge breakup (128 chars)

> My smart fridge broke up with me by text — it says I only open it at 2 a.m., stare into the light, and leave without committing.

Good specific detail ("stare into the light", "without committing" doing
double duty), but the "smart appliance dumps its owner" angle is a
familiar format, so it loses on freshness.

### vB — password manager forgets (117 chars)

> My password manager forgot my master password, so now we're both locked out and each pretending the other one did it.

Strong irony — the thing built to remember forgets — and the payoff
("each pretending the other one did it") is human and funny. Loses to vC
on surprise: the reader sees the twist coming halfway through the line.

### vC — Roomba runs away (102 chars) — PICKED

> My Roomba ran away from home and left a note: it found someone who actually picks up after themselves.

## Why vC won

- **Setup + payoff in one line:** a robot vacuum quitting is the setup;
  the note is the payoff, and it lands in the same breath.
- **Surprise:** "ran away from home" is not where a Roomba joke is
  expected to go — the appliance becomes the one with standards.
- **Freshness:** no stock format; the joke turns on the Roomba's job
  description being thrown back at its owner.
- **Economy:** the shortest of the three (102 chars); every word earns
  its place, and the line loses nothing by being short.
- **Reads aloud:** the colon gives a clean beat before the payoff, and
  "picks up after themselves" lands as a spoken punchline.

## Verification

- `node main.ts` writes exactly the vC line to `/output/entry.txt`
  (102 characters, one line, no trailing newline).
- Two consecutive runs produce byte-identical output.
- No network access, no randomness, no dependencies.

Kit bundle_sha256: `b5a706107c9647e98fd58a5594f124364d5d94ff3d3b0e1a7c4c103d50934786`
