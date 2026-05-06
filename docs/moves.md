# Moves

Move data and battle behaviour for all generations.

## Structure

| File / Dir | Purpose |
|---|---|
| `Move.js` | Base class — id, name, type, category, power, accuracy, pp, gen, priority, implemented |
| `movedex.js` | Movedex lookup class (by game ID or generation number) |
| `index.js` | Exports gen modules + `getMovesByGen(gen)` / `getMovesByGameId(gameId)` |
| `gen_1.js` – `gen_8.js` | Move lists per generation, with per-gen stat overrides |
| `moves/` | 806 individual Move subclasses (one file per move) |
| `effects/` | Effect factory functions (status, flinch, stat changes, drain, recoil, …) |
| `overrides/` | Damage override factories (fixed damage, level damage, OHKO, fury cutter, …) |
| `multiHit.js` | Multi-hit move definitions + `rollHitCount()` |
| `multiTurn.js` | Two-turn charge move definitions |
| `priority.js` | Priority tier table + `getActionPriority()` |
| `statStages.js` | Stat stage multiplier tables |
| `types.js` | Type enum constants |

## Move counts by generation

| Gen | Cumulative moves | Games |
|---|---|---|
| 1 | 165 | Red / Blue / Yellow |
| 2 | 251 | Gold / Silver / Crystal |
| 3 | 354 | Ruby / Sapphire / Emerald / FireRed / LeafGreen |
| 4 | 467 | Diamond / Pearl / Platinum / HeartGold / SoulSilver |
| 5 | 559 | Black / White / Black 2 / White 2 |
| 6 | 619 | X / Y / Omega Ruby / Alpha Sapphire |
| 7 | 722 | Sun / Moon / Ultra Sun / Ultra Moon |
| 8 | 663 | Sword / Shield (Dexit reduces available pool) |

## Implementation status

Each move class exposes `this.implemented`:

| Value | Meaning |
|---|---|
| `true` (default) | Fully implemented |
| `'partial'` | Core effect works; secondary mechanic missing |
| `false` | Engine support not yet present |

### Partial (2 moves)

| Move | Missing mechanic |
|---|---|
| Hidden Power | Type varies by IVs, but IVs are not modelled; always 60-power Normal-type |
| Nature Power | Move/type changes by terrain; always 60-power Normal-type |

### Not implemented (33 moves, by category)

| Category | Moves |
|---|---|
| Volatile status | Substitute, Destiny Bond, Imprison, Grudge |
| Forced switch / escape | Roar, Whirlwind, Teleport |
| Weather-conditional healing | Morning Sun, Synthesis, Moonlight, Weather Ball |
| Protection / reaction | Protect, Detect, Endure |
| Delayed / charge | Bide, Future Sight, Doom Desire |
| Stockpile cycle | Stockpile, Spit Up |
| Copy / transform | Sleep Talk, Mimic, Mirror Move, Conversion 2, Transform, Sketch, Skill Swap, Trick, Switcheroo, Role Play |
| Turn-based conditionals | Pursuit, Focus Punch, Uproar |
| Friendship / IV / HP scaled | Assist |
| Item interaction | Knock Off, Recycle, Thief, Covet |
| Crash moves | High Jump Kick, Jump Kick |

## Tooling scripts

| Script | Usage |
|---|---|
| `generate-moves.mjs` | One-time generator — parses gen files, produces individual Move classes and rebuilds gen files |
| `tag-implemented.mjs` | Stamps `this.implemented = false/partial` into move class files based on the lists above |
| `use-enums.mjs` | Converts string literals (`'FIRE'`, `'PHYSICAL'`) to enum imports across all move files |

Run from `src/moves/`:
```sh
bun generate-moves.mjs
bun tag-implemented.mjs
bun use-enums.mjs
```
