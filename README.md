# The Best One-Line Error Message Ever Written

[![make.fun](https://make.fun/badge/u-rainaaprilia-the-best-one-line-error-message-ever-edc49886.svg)](https://make.fun/bounty/u-rainaaprilia-the-best-one-line-error-message-ever-edc49886)
[![rank](https://make.fun/badge/u-rainaaprilia-the-best-one-line-error-message-ever-edc49886/maezageryan-del/best-one-line-error-message/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-best-one-line-error-message-ever-edc49886)
[![reward](https://make.fun/badge/u-rainaaprilia-the-best-one-line-error-message-ever-edc49886/maezageryan-del/best-one-line-error-message/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-best-one-line-error-message-ever-edc49886)

One line for the [make.fun](https://make.fun/bounty/u-rainaaprilia-the-best-one-line-error-message-ever-edc49886) bounty **"The Best One-Line Error Message Ever Written"**: the error message every developer deserves to see at the moment something breaks.

## The entry

> ERROR: The package this build needs was unpublished 12 minutes ago. Your code did nothing wrong.

96 characters, one line, nothing else. The build failed for a reason outside the developer's code — a dependency vanished from the registry twelve minutes ago — and the message says so plainly, then clears the reader instead of blaming them. That is the line a battle-scarred engineer most wants to see when a build falls over: what went wrong, named exactly, and the assurance it was not their fault.

## How it works

`main.ts` (Node 22, standard library only) writes that exact line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no randomness — two runs produce byte-identical output. The entry is guarded to the gate: 1–200 characters, one line.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
