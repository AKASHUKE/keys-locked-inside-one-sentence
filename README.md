# Your Keys Locked Themselves Inside - One-Sentence Excuse

[![make.fun · u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![rank](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/AKASHUKE/keys-locked-inside-one-sentence/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![reward](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/AKASHUKE/keys-locked-inside-one-sentence/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)

One sentence, told in the keys' own voice, explaining why they ended up
inside while you are stuck outside — 154/200 characters.

> Look, I meant to wait in the bowl by the door, but your coat pocket was warm, the deadbolt clicked itself, and now we're both pretending this was my plan.

## Craft note

The excuse is built in three beats. First, good intentions: the bowl by the
door is exactly where responsible keys wait. Second, a small domestic
temptation: the coat pocket was warm, and who among us has resisted that?
Third, blame quietly shifted to the deadbolt, which supposedly clicked
itself. It lands on the shared fiction that any of this was a plan — an
accusation the keys make against both parties equally.

## Run

```sh
node main.ts
```

The script self-checks before writing anything: the text must be non-empty,
a single line with no leading/trailing space, exactly one sentence (one
terminal punctuation mark, at the end), and within the 200-character limit.
It then writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`) and prints the sentence plus its character
count to stdout, so a failing check never leaves a stale entry file behind
as if it were valid.
