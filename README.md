# Taste of Home: One Line, One Trick

> Dad's scallion-oil noodles: fry scallions low till coin-brown, pour smoking oil over two spoons soy, one sugar - it hisses - toss till strands shine, eat standing up before anyone asks for some.

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![entry rank](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/chimu1234/makefun-taste-of-home/rank.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![entry reward](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/chimu1234/makefun-taste-of-home/reward.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

Bounty page: [Taste of Home: One Line, One Trick](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

## How it works

`main.ts` holds the one recipe line (194 characters, plain ASCII) and checks
it against the 1-200 character gate before writing. It writes the line to
`entry.txt` inside `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`), never
into the repository directory, then reads the file back and fails loudly if
the bytes differ. No network, no input, same output every run.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`candidates.md` keeps the twelve drafts, the top three, and the two revision
passes that produced the final line.

## Facts

| Item | Value |
| --- | --- |
| Bounty | Taste of Home: One Line, One Trick |
| Prize | $2, one paid place, no entry fee |
| Deadline | 2026-12-15 05:20 Beijing time |
| Output | `entry.txt`, one line, 1-200 characters |
| Licence | MIT |
