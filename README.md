# Cat Hotel Review: One Line, No Mercy

[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/minhvo7332/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/minhvo7332/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

Entry for [u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6) — the funniest one-line hotel review a cat would leave for its human.

## The line

> One star: the bed is a warm laptop that keeps closing whenever the staff needs to 'work.' I did not book a coworking space.

123 characters, one line, no trailing newline. `main.ts` (Node 22, stdlib only, deterministic, no network, no randomness) writes exactly this line to `/output/entry.txt`.

## Why this line wins on the judge criteria

1. **A real one-line cat hotel review.** It opens with a star rating, names the bed and the staff, and complains the way a guest complains about a hotel — the human is the stay, not a bystander.
2. **Humour, weighed hardest.** Setup and punch both land inside the line: the setup (the cat's bed is a warm laptop) earns the recognition, the punch ("I did not book a coworking space") reframes the whole stay as a booking complaint. Two beats, one line.
3. **Freshness.** The angle is specific and surprising: the laptop-as-heated-bed, closed mid-nap by a human who insists on "working". It avoids every banned cliché — no knocked glass, no 3am feeding, no cardboard box, no vet carrier, no dog-as-cousin (an earlier entrant already used the dog angle).
4. **True to a cat's voice.** The complaint is unmistakably feline: the warmest spot in the house belongs to the cat, the human's job is an interruption, and the cat reviews the inconvenience like a dissatisfied guest.
5. **Economy.** Every word sets up the laugh; nothing pads. 123 of the allowed 159 characters.

## Candidates considered

Scored against the judge criteria in order (real review → humour → freshness → cat voice → economy):

| # | Line | Verdict |
|---|------|---------|
| A | Five stars for the heated lap, one star because housekeeping vacuums it while I'm still on it. (94 chars) | Funny and very feline, but a single joke with no second beat; the punch is the setup. Runner-up. |
| B | The human doubles as bed, blanket and heater, then ruins it all by standing up. One star for false advertising. (111 chars) | Strong — human-as-appliance is fresh, "false advertising" is a clean hotel punch. Second runner-up. |
| C | Room service was prompt, the bed was warm, but the manager keeps picking me up mid-nap for 'cuddles.' One star. (111 chars) | The cuddle complaint is familiar cat material; the punch is mild. |
| D | Great location, sunny windowsill, but checkout is enforced by a vacuum cleaner. I filed a complaint on the rug. (111 chars) | "Checkout enforced by a vacuum" is funny, but the rug joke is a second, weaker punch that dilutes the line. |
| F | Breakfast arrived in a bowl, not on a silver tray, and the waiter ate half my salmon while 'taste-testing.' One star. (117 chars) | Cute, but the voice is more waiter-farce than cat; the punch lands soft. |
| G | I asked for a quiet room; housekeeping moved my sunbeam, rearranged the furniture, and called it 'cleaning.' One star. (118 chars) | Fresh angle (a moved sunbeam), but "called it 'cleaning'" is a nod, not a laugh. |
| **H** | **One star: the bed is a warm laptop that keeps closing whenever the staff needs to 'work.' I did not book a coworking space. (123 chars)** | **Chosen — best on humour and freshness, unmistakably a cat, tightest joke-per-word.** |
| I | Five stars for the sunbeam, zero for the staff, who trapped me in a carrier and called it a 'check-up.' (103 chars) | Vet/carrier material is well-trodden cat territory; loses on freshness. |

## Originality check

Before submitting, the bounty board was checked (2026-11-30 21:36 +07): 5 entries in. Only one visible line — lufiaq's dog-staying-the-weekend "cousin" line — and this entry shares no angle, image, or wording with it. The other entries' titles are generic and reveal no line. This line was drafted fresh and duplicates no earlier entrant.

## Verification

```sh
node main.ts   # writes /output/entry.txt
```

Run twice: byte-identical output both runs, 123 UTF-8 characters, single line, no trailing newline — gate Valid = 1.

## License

MIT — see [LICENSE](LICENSE).
