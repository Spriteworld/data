# Moves

Move data and battle behaviour for all generations.

## Structure

| File / Dir | Purpose |
|---|---|
| `Move.js` | The Move class — id, name, type, category, power, accuracy, pp, gen, priority, target, flags, critStage, effect, effectChance, effectThreshold, implemented |
| `moveTable.js` | `MOVE_TABLE`: every move (806), one row each, latest-generation values; `gen` introduced it, `removedIn` dropped it |
| `genOverrides.js` | `GEN_OVERRIDES[gen][moveId]`: only the fields that differ from the row in that generation |
| `moveLists.js` | `movesForGen(gen)` (the gen's Move instances, id order, cached) and `allMoves()` |
| `index.js` | `getMovesByGameId(gameId)` and `getAllMoves()` (the package root's `Moves` namespace) |
| `moveDefs.js` | `getMoveDef` / `getAllMoveDefs` — battle view of a gen's Move instance |
| `attrs/` | Battle behaviour: the move attrs `getMoveDef(...).attrs` holds (see `docs/BattleRules.md` → Attrs) |
| `targets.js`, `flags.js` | `MOVE_TARGET` and `MOVE_FLAG` / `hasFlag` |
| `hmMoves.js` | `HM_MOVES`, `isHmMove(moveId, gen)` |
| `substitute.js` | `substituteBlock`: what a Substitute stops |
| `genDifferences.js` | `GEN_DIFFERENCES`: Gen 1–3 moves whose behaviour changes between generations |
| `testing/` | `decompMoves.js`, the decomp move-table reader (below) |
| `definitions.js` | Move category constants (`PHYSICAL`, `SPECIAL`, `STATUS`) |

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

Each move has `implemented`: `true` (the default), `'partial'` or `false`. Only Switcheroo's row sets it
(`false`); `getAllMoves()` leaves such a move out.

What a move does in battle is its attr list, `getMoveDef(id, gen).attrs`, built from its `effect` (see
`docs/BattleRules.md` → Attrs). Every Gen 1–3 effect has attrs. Moves added after Gen 3 have `effect: null`, so their
attr list is empty: damaging ones deal plain damage and their own extra effects are not modelled yet.

## Base values and per-generation overrides

A `moveTable.js` row holds the move's **latest-generation** values (fields equal to the Move defaults left out). `genOverrides.js` holds, per generation, only the fields that differ from the row there — each generation against the row, not against the previous generation:

```js
// moveTable.js
{ id: 44, name: 'bite', type: 'DARK', category: 'PHYSICAL', power: 60, accuracy: 100, pp: 25, gen: 1, flags: [...], effect: 'FLINCH_HIT', effectChance: 30, ... },
// genOverrides.js
1: { ..., 44: { type: 'NORMAL', effectChance: 10, effectThreshold: 26, ... }, // bite
```

A generation's list (`movesForGen(gen)`) is every row with `gen <= g` and not `removedIn <= g`, each as `new Move({ ...row, ...GEN_OVERRIDES[g][id] })`. `getAllMoves()` takes each move from the last generation that has it (a move Sword / Shield dropped keeps its Gen 7 values). Both files are plain data with no imports; `scripts/gen-moves.mjs` writes the battle fields and re-emits both in one format (`scripts/lib/moveFile.mjs`), keeping hand edits to the other fields.

Battle fields on `Move` (defaults in brackets):

| Field | Meaning |
|---|---|
| `target` [`'NEAR_OTHER'`] | `MOVE_TARGET` key (`targets.js`) |
| `flags` [`[]`] | `MOVE_FLAG` values (`flags.js`) |
| `priority` [`0`] | |
| `critStage` [`0`] | 1 = high-crit move |
| `effect` [`null`] | Battle effect name, pokeemerald vocabulary (`FLINCH_HIT`, `BURN_HIT` …) |
| `effectChance` [`0`] | Secondary effect chance, percent |
| `effectThreshold` [`null`] | Gen 1/2 only: the chance as the game's 0–255 roll threshold |

`scripts/gen-moves.mjs` (run from data/) writes these from PokeRogue (latest gen) and the Gen 1–3 decomps; see `docs/BattleRules.md` → Generated data. Type, category, power, accuracy and PP are hand-maintained. `moves/testing/decompMoves.js` reads the decomp move tables and compares them field by field; `decompMoves.test.js` and battle-pr's generated per-gen move docs (battle-pr docs/gen*/moves.md) both use it. `abilities/testing/decompAbilities.js` does the same for pokeemerald's ability list (`abilities/decompAbilities.test.js`).
