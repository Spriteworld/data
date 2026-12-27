# Changelog

All notable changes to the Pokémon data package, newest first. Built from the git history.

## 2026-12-27
- Added the `levelCap` battle feature: the level EXP can't take the player's Pokémon past.
- Added the `minCatchRate` battle feature: the lowest chance (%) a thrown ball has of catching, in every generation.

## 2026-12-26
- Added ability descriptions.
- Expanded Tera support.
- Added a Gen 3 item catalogue and TM/HM learnsets.
- Moved the HM code into the HM item classes.
- Added the DexNav key item.
- Added the Sky Chart key item.
- Added the Mach Bike, Acro Bike and Wailmer Pail key items, and HM08 Dive.
- Added Day Care and egg rules (Gen 3): compatibility, inherited IVs and moves, hatching, and Day Care levels and cost.
- Added Gen 3 egg moves, generated from pokefirered (`scripts/gen-egg-moves.mjs`), with `getEggMoves` on the Dex.
- Added `isEgg` to stored Pokémon.
- Added Safari Zone battle rules: Safari Balls, bait, rocks and flee rates.
- The Old, Good and Super Rod, Itemfinder, VS Seeker, Escape Rope and Coin Case can now be used in the field.
- Using HM02 Fly opens the map to choose where to land.
- HM03 Surf now checks for the HM and its badge (`canUseHm`) instead of the `has_surf` flag.
- Bikes can't be dismounted on Cycling Road.

## 2026-12-15
- Added basic Tera support.
- Fixed some naming issues.
- Updated some stats.

## 2026-12-13
- Moved key item data and logic here from the overworld project.
- Added physical and special move checks.
- Exported `gen12DVs`.
- Cleaned up code and updated the docs.

## 2026-12-09
- Added files missing from the previous update.
- These include battle mechanics, abilities, held items and level-up learnsets.
- Added scripts that generate data from the game decomps.
- Updated references to the other packages.

## 2026-12-08
- Major restructure of moves, items and Pokédex data.
- Removed the one-file-per-move layout and the old per-gen move lists.
- Added the game decomps, the Emerald expansion and Showdown as submodules.

## 2026-05-06
- Added items from Gen 1–3.

## 2026-04-20
- Normalised some Pokémon names.
- Moved the Pokémon builder here from the main game.

## 2026-04-18
- Added more items.
- Fixed Pay Day.

## 2026-04-03
- Linter fixes.

## 2026-04-02
- Added Gen 1 and Gen 2 learnsets.
- Fixed a typo.

## 2026-03-31
- Gave every move its own file.
- Added abilities, the first items and FireRed/LeafGreen learnsets.
- Added Gen 2 and Gen 3 evolutions.
- Added encounter and escape calculations.

## 2025-03-15
- Started the Gen 1 evolution data.
- Added an `Evolution` class and exported the Pokédex.
- Renamed `EVOLUTION` to `EVOLUTION_METHOD`.

## 2024-04-26
- Fixed imports.

## 2024-04-24
- Reworked the damage calculation and its tests.
- Added tests for `percentChance`.
- Updated dependencies and dropped `yarn.lock`.

## 2022-02-18
- Added more evolution types.

## 2022-02-15
- Started per-game Pokédexes, replacing the per-gen ones.

## 2021-12-14
- `calcDamage` now returns a single damage value.
- Added `calcDamageRange` for the full range of rolls.
- Added a `percentChance` utility.

## 2021-12-06
- Updated the readme.

## 2021-10-24
- Checked the movesets against Bulbapedia, thanks to PrudenGaming.

## 2021-10-19
- `calcDamage` now works, with tests.

## 2021-10-18
- Improved the single and dual type tests, thanks to PrudenGaming.
- Added critical hit damage tests.
- Improved the Gen 1 movedex.

## 2021-10-17
- Started the damage calculation.
- Added reusable utility functions.
- Fixed typos in the type tests.

## 2021-10-16
- Added type effectiveness, with tests.
- Simplified the type checks.

## 2021-10-10
- Added the movedex, with tests.
- Made move types uppercase.

## 2021-10-09
- Updated the Pokédex and `basePokemon`.
- Added a `calcDamage` placeholder.

## 2021-10-03
- Added the Pokédex lookup and `basePokemon`, with tests.
- Added stat validation.
- Upgraded testing, linting and dependencies.

## 2021-09-30
- Added the first movesets by gen.
- Started the Pokédex, keyed by species.
- Added `getPokedexByGameId` and removed `getPokedexByGen`.
- Added gender constants.
- Steel no longer resists Ghost and Dark from Gen 6, thanks to Pruden.
- Renamed weakness to resistance.
- Added linting, and fixed the type and move tests.

## 2021-09-29
- First working code, with stat and level calculations.
- Added type weaknesses, strengths and immunities.
- Fixed typings being set per gen.

## 2021-09-28
- Initial commit.
