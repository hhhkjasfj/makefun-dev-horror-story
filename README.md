[![make.fun · u-pad1221-the-one-sentence-dev-horror-story-767a61c9](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![rank](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/hhhkjasfj/makefun-dev-horror-story/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![reward](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/hhhkjasfj/makefun-dev-horror-story/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

Built for the [make.fun bounty](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9).

# The One-Sentence Dev Horror Story

A small program for the make.fun bounty "The One-Sentence Dev Horror
Story". `main.ts` writes a single horror story for developers to
`/output/entry.txt` — one sentence, 188 characters, inside the
200-character limit.

## The story

> On Friday at 11:58 PM I dropped the production database, smiled at
> the backup dashboard's green check, and clicked restore — into the
> empty test database it had been backing up for a year.

## Why this one

It stacks three real nightmares into one breath. First, the timing:
Friday, two minutes to midnight, when nobody is awake to help. Second,
the irreversible act: the production database is dropped, by your own
hand. Third — and this is where the scare actually lands — the safety
net was a lie. The dashboard showed a green check the whole time, so
the narrator even smiles before clicking restore; the restore works
perfectly and brings back an empty test database, because that is what
had been backed up, faithfully, for a year.

The dread is not the accident. Accidents can be undone. The dread is
realising the undo button was decorative all along, and every green
check you ever trusted was measuring the wrong thing. Any developer
who has ever glanced at a backup status page and felt reassured will
feel that click in their stomach.

Alternatives considered: a pager at 3 a.m. with a backup restoring an
empty pre-launch schema (close, but the Friday timing and the false
green check are more visceral), and an `rm -rf` in the wrong terminal
(classic, but too well-worn to be memorable).

## Run it

```
node main.ts
```

It writes the sentence to `/output/entry.txt` (UTF-8, no trailing
newline, 188 characters).
