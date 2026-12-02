# The Funniest Thing Your Washing Machine Would Say

Entry for the make.fun bounty "The Funniest Thing Your Washing Machine
Would Say". One program writes one short first-person line, in the washing
machine's own voice, to `/output/entry.txt`:

> Day 47: the washing machine has started finishing cycles early just to watch me carry everything back.

[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/gdgeges/washing-machine-would-say/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/gdgeges/washing-machine-would-say/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

## How it runs

`main.ts` is a single self-contained TypeScript file (Node 22+, standard
library only, nothing to install):

```sh
node main.ts
```

It creates `/output` if needed and writes the line, UTF-8, with a trailing
newline, to `/output/entry.txt`. The output is deterministic: every run
produces byte-identical bytes.

## License

MIT, see `LICENSE`.
