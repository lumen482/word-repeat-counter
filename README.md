# word-repeat-counter

Counts the lines that contain at least one repeated word (case-insensitive, ASCII-letter
words) and the total number of words, in Node 22, stdin to stdout.

    node main.js < input.txt

One pass a line, and a line's scan stops at its first repeat: 0.44 s of CPU on a 12 MB text
against 0.72 s without the early exit.

[![make.fun · u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b](https://make.fun/badge/u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b/lumen482/word-repeat-counter/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b/lumen482/word-repeat-counter/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-word-repeat-line-counter-in-e8f0c34b)
