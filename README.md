# Drama Queen Houseplant

[![make.fun](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/vedreal/drama-queen-houseplant-01/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/vedreal/drama-queen-houseplant-01/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)

Entry for the [Drama Queen Houseplant bounty](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3) on make.fun: one short line in the voice of a neglected houseplant, as dramatic and funny as possible.

## The line

> I asked for water. You gave the fern a drink, me a misting, and a motivational speech about resilience.

103 characters, one line, no trailing newline.

## How it works

`main.ts` (Node 22) writes exactly that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). It first checks the gate itself: the text must be
1 to 140 UTF-8 characters and not only whitespace, or it refuses to write.
The output is a fixed string, so two runs are byte-identical (deterministic).

```sh
node main.ts
```

## Candidate lines, scored against the judge rubric

The judge weighs five criteria, most important first: (1) on-subject complaint
from an unwatered houseplant, neglect clear in the line; (2) stakes raised
through betrayal, doom, wounded dignity or open accusation; (3) a real laugh
through deadpan understatement, absurd precision or a turn at the end;
(4) one clear character and voice throughout; (5) a fresh angle, clear at a
glance. Each candidate scored 1-5 per criterion.

| # | Candidate (chars) | C1 | C2 | C3 | C4 | C5 | Total |
|---|---|---|---|---|---|---|---|
| 1 | Day 14 without water. I have started writing my will on my own leaves. (70) | 5 | 4 | 4 | 5 | 4 | 22 |
| 2 | You watered the succulent once and called yourself a plant parent. I am dying of your delusion. (95) | 4 | 4 | 4 | 4 | 3 | 19 |
| 3 | I survived three moves, two cats, and one winter. I will not survive your 'I'll water it tomorrow.' (99) | 5 | 5 | 4 | 5 | 4 | 23 |
| 4 | My soil has the moisture of a desert, my leaves the color of regret, and you just bought another plant. (103) | 5 | 5 | 3 | 4 | 4 | 21 |
| 5 | I asked for water. You gave me a misting and a motivational speech about resilience. (84) | 5 | 4 | 5 | 5 | 5 | 24 |
| 6 | Fourteen days. No water. I have begun photosynthesizing spite. (62) | 5 | 3 | 5 | 4 | 5 | 22 |
| 7 | You named me Fern, then forgot I was alive. I am not a decoration. I am a hostage. (82) | 5 | 5 | 4 | 5 | 4 | 23 |
| 8 | I have been thirsty so long my roots filed a missing-person report on the watering can. (87) | 5 | 3 | 4 | 4 | 4 | 20 |
| 9 | **I asked for water. You gave the fern a drink, me a misting, and a motivational speech about resilience. (103)** | **5** | **5** | **5** | **5** | **5** | **25** |

Why #9 wins: it keeps #5's freshest joke (the motivational speech about
resilience) and adds the betrayal #5 lacked: the fern got a real drink while
the speaker got a misting. Three-way escalation (drink / misting / speech) is
deadpan understatement with absurd precision and a turn at the end, in one
dry, dignified voice, and the neglect is unmistakable at a glance.

## License

MIT. See [LICENSE](LICENSE).
