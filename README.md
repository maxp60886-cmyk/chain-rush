# chain-rush

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/maxp60886-cmyk/chain-rush/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/maxp60886-cmyk/chain-rush/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Chain Rush is a fast word-chain game with one twist: every word must start with the last letter of the word before it. One long chain, no breaks, against a 90-second clock.

## How it plays

- You get a starting word. Your next word must **start with its last letter** — then the next starts with *that* word's last letter, and so on. Example: **APPLE → ELEPHANT → TIGER → RAINBOW → WINDOW**.
- **90 seconds** on the clock. Every 5th word in a row adds **+5 seconds** and levels you up.
- **Scoring:** 10 points per letter, plus bonuses for rare letters (J +5, Q/X/Z +8), times a combo multiplier that grows with your unbroken streak.
- Words must be **3+ letters**, in the word list, and **not used before** in the round.
- Stuck? **Hint** shows a valid word for −15 points. The required letter is always shown in gold.
- On-screen A–Z keyboard, typing, and Enter all work. Best score is saved locally.

## Run it

```sh
python3 -m http.server --directory game 8000
# open http://localhost:8000/
```

No build step, no network requests, no sign-up — open `game/index.html` in a desktop browser and play.

---

<sub>Entered on [make.fun](https://make.fun/?ref=cctk1wb8&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
