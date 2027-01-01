# Battle rules in data/

data/ holds every Pokémon rule the battle engine (`../battle`) needs: numbers, formulas, tables, and (from M3 on) move, ability and item attrs. The engine holds runtime state and the order things happen in. This document is the contract between the two.

## Ground rules

- **Every calculation takes `generation`.** That is a number or a `GEN_N` config object; the default is Gen 3. The engine always passes it explicitly.
- **Pure functions.** Nothing in `mechanics/` reads global state, and only `breeding.js` falls back to `Math.random`. Randomness enters in one of three ways:
  - an **rng port**: any object with `int(n)` (uniform 0..n−1, like `Random() % n`) and `chance(num, den = 100)`. `utilities/rng.js` `RNG` implements both.
  - a **pre-rolled value**, such as `randomRoll` for damage.
  - a plain `rng()` **function** returning [0, 1), for rules the game runs outside battle: `mechanics/breeding.js` (default `Math.random`) and `rollWildHeldItem`.
- **Decomp-exact for Gens 1–3.** The sources are pokered, pokecrystal and pokeemerald. The file headers cite the routine each formula follows. Gen 4+ uses a generic modern path.
- **No legacy API.** The exports from before the battle engine are gone (see [Legacy](#legacy-removed-2026-12-03)).

## Modules

| Module | Exports | Notes |
|---|---|---|
| `pokemon/utilities/calcDamage.js` | `calcMoveDamage(input, gen)`, `rollDamageRandom(rng, gen)`, `applyDamageRandom` | Per-gen decomp formulas (`calcDamageGen1` … `calcDamageModern`, reached through `calcMoveDamage`). `DamageInput` / `DamageResult` typedefs are in the same file. Type effectiveness is applied row by row in table order, as the games do. Not in the `Mechanics` namespace |
| `mechanics/typeMultipliers.js` | `getTypeMultipliers`, `getTypeEffectiveness`, `gen1AiTypeEffectiveness` | Gen 1–3 walk the ordered `MATCHUPS` rows in `types/gen_{1,2,3}.js` (generated), with a Foresight cut-off. `gen1AiTypeEffectiveness`: pokered AIGetTypeEffectiveness, the Gen 1 trainer AI's check, which reads only the first row matching either defender type (the "type bug"; battle's `typeBug` AI flag). Not used for damage |
| `pokedex/passives.js` | `SPECIES_PASSIVES`, `getSpeciesPassive(speciesId, form = 0)` | PokeRogue's passive ability per species (generated, see "Generated data"; see "PokeRogue passives" below) |
| `abilities/abilityBlocks.js` | `abilityBlocks(ability, effect, gen)` | `ability` may be a list (ability and passive): true when any blocks. Whether an ability would stop a status (Leaf Guard with `weather`), tag, move type, sound move, stat drop, an ally's move (Telepathy) or weather damage, read from its attrs without a battle (no ctx, nothing announced). For look-ahead callers such as battle's AI move scoring; the battle itself runs the attrs |
| `mechanics/statStages.js` | `applyStatStage`, `changeStage`, `clampStage`, stage tables | Gen 1/2 clamp to 1..999 |
| `mechanics/crit.js` | `getCritChance`, `rollCrit`, `critMultiplier` | Gen 1: base speed; Gen 2: /256 table; Gen 3–5: 1/16 1/8 1/4 1/3 1/2 by stage; Gen 6: 1/16 1/8 1/2 1; Gen 7+: 1/24 1/8 1/2 1 (the `critStages` feature). `extraStages` adds to the stage (Dragon Cheer: 1, or 2 for a Dragon type) |
| `mechanics/accuracy.js` | `getHitChance`, `rollHit` | Gen 1 1/256 miss; Gen 3 weather / ability rules. Lock-On, Protect, semi-invulnerable targets and X Accuracy are the engine's checks, before this one |
| `mechanics/turnOrder.js` | `orderActions`, `getEffectiveSpeed`, `rollQuickClaw`, `goesFirst`, `abilityPriority` | Priority → Stall (last in its bracket) → Quick Claw → speed → coin flip |
| `mechanics/status.js` | sleep/confusion/paralysis/thaw rolls, `residualDamage`, `isStatusImmuneByType` | |
| `mechanics/confusion.js` | `confusionDamage({level, attack, defense, attackStage, defenseStage, burned}, gen)` | Typeless 40-power self-hit; Gen ≤2 scales stats over 255 by /4, Gen 3+ halves when burned; min 1 |
| `mechanics/escape.js` | `rollEscape` | |
| `mechanics/exp.js` | `splitExp(input, gen)`, `gainEvs`, `gainStatExp`, `levelUpFriendship`, `walkingFriendship`, `poisonFaintFriendship`, `expForLevel`, `levelForExp`, `capExp` | One fainted foe's EXP shared over the party, in print order: `{ baseExp, level, baseStats, evYield, trainer, receivers: [{ participant, expShare, luckyEgg, traded, fainted, level }] }` → `[{ index, exp, boosted, evs \| statExp }]`. Gen 3 pokeemerald `Cmd_getexp` (half to participants, half to Exp. Share holders, min 1; Lucky Egg / trainer / traded ×1.5, "a boosted" = traded); Gen 2 pokecrystal `GiveExperiencePoints` (halved base stats and EXP with a holder, two passes); Gen 1 pokered `GainExperience` (divided by participants). The `expShare` battle feature: `'hold-item'` is the above; otherwise, while the share is on (`'always-on'`, or `'key-item'` / `'toggle'` with `expShareOn` not false), every living non-participant gets half the undivided EXP and the held item is ignored. `useModernExpSplit` (B_SPLIT_EXP, Gen 6+): nothing is divided; participants get the full EXP, holders half. `useModernScaledExp` (B_SCALED_EXP): baseExp·level/5, each grant scaled by the level gap (⌊(2L+10)^2.5⌋/⌊(L+Lp+10)^2.5⌋, + 1) after its boosts. `expMultiplier`: each grant ×N after every other boost. `gainEvs`: `MonGainEVs` order and 510 / 255 caps, Pokérus and Macho Brace ×2. `gainStatExp`: Gen 1/2 stat exp (cap 65535, Pokérus Gen 2). `levelUpFriendship`: +5 / +3 / +2, Soothe Bell ×1.5, Luxury Ball +1 (Gen 3) |
| `learnsets/levelUp/` | `getLevelUpLearnset(species, gen, game?)`, `getLevelUpMoves(species, level, gen, game?)` | Generated level-up learnsets, a table per generation, plus FireRed's and LeafGreen's own (`gen3FireRed.js`, `gen3LeafGreen.js`: the species that differ from Emerald's), read with `game` or from a Dex of that game (`gen1.js`–`gen9.js`; sources under Generators below), `[[level, moveId]]` in decomp order. Gen 1 starts with pokered's starting moves (base_stats "level 1 learnset") as level-1 entries, the shape Gen 2/3 give theirs. From Gen 7 on, level 0 is a move learned on evolving. For every kind of learnset (`learnsets/tables.js`), a species its generation's game doesn't have is read from the latest earlier generation that has it, else the first later one, and moves the generation doesn't have are left out |
| `pokemon/buildMon.js` | `buildMovesFromLevelUp(species, level, gen, game)` | A generated mon's starting moves from the level-up learnset above (any generation): walked in order up to its level, level-0 (evolution) moves skipped, repeats skipped, oldest dropped past four (pokered WriteMonMoves, pokecrystal FillMoves, pokeemerald GiveBoxMonInitialMoveset). `buildMon` uses it unless a `learnsets` table is passed; the old FRLG name table (`learnsets/frlg.js`) is only the fallback for a species with no generated learnset. Until 2026-12-04 Gen 1 used that FRLG table and could give later-generation moves (Metal Claw on a Red Charmander), which battle rejects |
| `learnsets/machines/` | `getMachineLearnset(species, gen)`, `canLearnMachine(species, moveId, gen)`, `machineMove(itemId, gen)` | Generated TM / HM learnsets, a table per generation (`gen1.js`–`gen9.js`): species → the move ids of the machines it can learn. `learnsets/tutors/` (`getTutorLearnset`, Gen 2–8) and `learnsets/eggMoves/` (`getEggMoves`, Gen 2–9) work the same way. The item catalogue still has only the Gen 3 machines. `machineMove` is the move a TM / HM item teaches (catalogue `move`) |
| `moves/hmMoves.js` | `HM_MOVES`, `isHmMove(moveId, gen)` | HMs per generation (can't be forgotten on level-up) |
| `pokemon/evolutions/levelUpEvolution.js` | `getEvolutions(species, gen)`, `getLevelUpEvolution(species, ctx, gen)`, `getItemEvolution(species, item, mon, gen)`, `getTradeEvolution(species, heldItem, gen)`, `isEvolutionItem(item, gen)`, `EVOLUTION_FRIENDSHIP` (220) | The tables are `gen_1.js`–`gen_3.js`. `getItemEvolution`: what an evolution stone used from the bag gives (the first entry for that item; Gen 4+ gender and day / night item evolutions need `mon.gender` / `mon.timeOfDay`; a held Everstone blocks it from Gen 2, unlike the games), or the Link Cable: `getTradeEvolution`'s, a trade's evolution, with `usesHeldItem: true` when it takes the held item (Everstone blocks it from Gen 2). `getLevelUpEvolution`: level-up evolutions only: level, friendship (day / night with `ctx.timeOfDay`), Tyrogue's stats, Wurmple's personality, Feebas's beauty, Ninjask with `alsoCreates: 292`. First match for Gen 1/2, last for Gen 3 (pokeemerald `GetEvolutionTargetSpecies`); Everstone (`holdEffect: 'PREVENT_EVOLVE'`) blocks from Gen 2 |
| `mechanics/catch.js` | `rollCatch(p, rng, gen, critRng?)` → `{ caught, shakes, critical }` (4 = caught; a critical throw shows 1); `criticalCaptureChance`, `hasCriticalCapture` (the `criticalCapture` feature), `CRITICAL_CAPTURE_MULTIPLIERS`, `rollCatchGen1`, `rollCatchGen2`, `gen2BallRate`, `gen2FinalCatchRate`, `ballMultiplier`, `getCatchOdds`, `ballKey` | Gen 1 pokered `ItemUseBall`, Gen 2 pokecrystal `PokeBallEffect` (with its status, Moon and Love Ball bugs), Gen 3 pokeemerald `Cmd_handleballthrow`. `p = { catchRate, ball, hp, maxHp, status, ballContext }`; `ballContext` carries what the special balls read (`level`, `playerLevel`, `turn`, `caughtBefore`, `underwater`, `fishing`, `weight`, `species`, `gender`, `types` …). `p.criticalCapture = { caughtCount, catchingCharm }` gives the critical capture roll when the `criticalCapture` battle feature is on (default Gen 5+; Gen 1/2 use their catch rate as the odds) |
| `mechanics/safari.js` | `safariEncounter({ catchRate, fleeRate })` → the encounter's state, `throwBait(state, rng)`, `throwRock(state, rng)`, `safariReaction(state)` → `{ state, reaction }`, `safariCatchRate(state)`, `safariFleeChance(state)` (%), `rollSafariFlee(state, rng)`; `SAFARI_FLEE_RATES` by dex number; `SAFARI_BALLS`, `SAFARI_STEPS`, `SAFARI_FEE` | pokefirered's Safari Zone (`battle_main.c`, `HandleAction_ThrowBait` …). States are plain and never changed in place. Emerald's PokéBlock and "go near" are not covered |
| `items/battle/balls.js` | `getBall(ball, gen)` → `{ id, key, name, gen }` or `null`, `ballIds(gen)`, `ballId(anySpelling)` | Balls thrown from the bag, per generation (no Safari / Park Ball) |
| `mechanics/context.js` | typedefs `BattlerView`, `BattleContextPort` | The ctx port (below) |
| `mechanics/testing/` | `FakeRng`, `FakeBattleContext` | For data's unit tests; import them by path (not exported from the package root) |
| `moves/moveDefs.js` | `getMoveDef(idOrName, gen)`, `getAllMoveDefs(gen)`, `normalizeMoveKey` | Frozen def read off the gen_N Move instance: base stats, category (by type in Gen ≤ 3), target, flags, priority, critStage, effect, effectChance, effectThreshold (Gen 1/2), `multiHit`, `multiTurn`, `implemented`, `attrs` (below) |
| `types/gen_{1,2,3}.js` | `MATCHUPS`, `FORESIGHT_INDEX`, `IMMUNITY`/`RESIST`/`STRENGTH` | Ordered decomp matchup rows (generated); the legacy maps are derived from them. `gen_3` re-exports `gen_2` (identical tables) |
| `pokedex/battleSpecies.js` | `getBattleSpecies(idOrName, {game, generation, gender, forme})` | Searches the generation's `SOURCES`. Gen 3 reads `rse` → `frlg` → `gen_3.js` (GSC only supplies Johto weights). Gen 4–9 read the national `gen_N.js` first (every species, every field for Gen 4–7; Gen 8–9 have types, stats and abilities, the rest only for some Gen 9 species), then the game dexes (`GAME_DEXES`, `pokedex/gameDexes.js`) for forms and Megas. Species from a later generation are `null`. With `game`, only that game's dex |
| `mechanics/bossSegments.js` | `bossSegmentBoundary`, `bossSegmentIndexAt`, `bossSegmentDamage({damage, hp, maxHp, segments, segmentIndex}, gen)` → `{damage, segmentIndex}`, `bossSegmentBoostStages`, `pickBossBoostStat(candidates, rng, gen)` | PokeRogue boss HP segments (an extra, same in every generation). The index is the shields left; a hit stops at the next boundary, an overflow of 2^k segments breaks k more. The engine keeps the state and decides which causes skip the clamp (battle docs/BattleTypes.md) |
| `mechanics/badges.js` | `badgeBoostCounts(badges, gen)`, `applyBadgeBoost(stat, count, gen)`, `spDefenseBadgeCount`, `glacierBadgeBoostsSpDefense`, `restackBadgeBoosts`, `BADGE_BOOST_TABLES`, `badgeBoostTable` | Badge stat boosts (the `badgeBoosts` feature). Badges are numbers 1–8 the game passes in; boosts are counts per stat, read from `badgeBoost` on the damage sides and speed params. Gen 1/2: ×9/8 (cap 999) on the staged stat, before burn / paralysis, not on a raw-stat crit; Gen 3: ×1.1 on the raw stat (Speed after its stage). The Glacier Badge bug (`faithfulBugsGen2`) and the Gen 1 stacking bug (`restackBadgeBoosts`, the engine calls it under `faithfulBugsGen1`) |
| `mechanics/pickup.js` | `rollPickup(mon, rng, gen)`, `pickupItem(rand, level, table)`, `PICKUP_EMERALD`, `PICKUP_FRLG` | Pickup after a win: 1 in 10, then pokeemerald's level-banded table with the rare rolls or pokefirered's berry table (the `pickupTable` feature) |
| `mechanics/blackout.js` | `blackoutMoneyLoss({ money, badgeCount, highestLevel }, gen)`, `BLACKOUT_BADGE_MULTIPLIERS` | Money a lost battle costs, charged by the game (the `blackoutMoney` feature): half, or highest level × 4 × the badge multiplier, never more than the player has |
| `mechanics/breeding.js` | `daycareCompatibility`, `firstStage`, `eggOf`, `eggMoveset`, `eggCycles`, `createEgg`, `breedEgg`, `offspringRoll`, `eggAppears`, `hatchEgg`, `boardMon`, `daycareLevels`, `daycareCost`, `collectMon`, `EGG_HATCH_LEVEL`, `COMPATIBILITY`, `EGG_CHECK_STEPS` | Day Care and eggs, on stored Pokémon |
| `mechanics/pokerus.js` | `hasPokerus`, `hadPokerus`, `pokerusState`, `givePokerusRandomly(party, rng, gen)`, `spreadPokerus(party, rng, gen)`, `pokerusDayTick(mon, days, gen)`, `POKERUS_ROLLS` | Catching, spreading and wearing off |
| `mechanics/{moveKind,grounded,effectChance,abilityDamage}.js` | `isPhysicalMove(category, type, gen)`, `isGrounded(view, field)`, `rollEffectChance(chance, rng, gen)`, `hasMoldBreaker`, `targetAbilities`, `abilityStatDelta` … | Small rules shared by the formulas, the attrs and the engine. `beatUp.js`, `tera.js` and `ruleset.js` have their own parts below |
| `moves/hiddenPowerOf.js` | `hiddenPowerOf(moveId, ivs, gen, asType?)` → `{ type, power, category }` or `null` | What Hidden Power is in battle, for menus to show |
| `moves/attrs/gen9Effects.js` | `userMoveType(moveId, user)` → type or `null` | The type a Gen 9 move takes from its user: Tera Blast, Raging Bull, Ivy Cudgel, Tera Starstorm |
| `items/wild/` | `rollWildHeldItem(speciesId, { rng, generation, game, compoundEyes })` | The item a wild Pokémon holds (generated tables) |
| `mechanics/features.js` | `BATTLE_FEATURES`, `defaultFeatures`, `resolveFeatures`, `withFeatures`, `feature`, `dataFeatureKey` | Battle features: single rules a world changes without changing the generation (see below) |
| `pokedex/generations.js` | `GEN_1`…`GEN_9`, `GENERATION_RANGES`, `PHYSICAL_TYPES_GEN1_3` | Per-generation configs (formerly `generations/index.js`) |
| `pokedex/utilities/games.js` | `GAME_INFO`, `generationForGame(gameId)`, `dexForGame(gameId)` | The one game → {generation, dex} table; `getPokedexByGameId` reads it |
| Enums | `MOVE_TARGET`, `MOVE_FLAG`/`hasFlag`, `VOLATILE`, `SIDE_CONDITION`, `BATTLE_TERRAIN`, `BATTLE_TYPE`, `FORMAT_LAYOUT`, `SIDE`, `WEATHER` (`weather.js`), `FIELD_CONDITION` / `TERRAINS` (`fieldConditions.js`) | |

The package root exports only what battle and character import; `src/index.exports.test.js` lists it. Everything in `mechanics/` but `context.js` (typedefs) and `testing/` is on the `Mechanics` namespace, and so is `src/weather.js`. Other functions above are imported by path inside data.

## Generation rules

`GEN_N` objects carry no battle-rule fields (the old `pokedex/battleRules.js` fields and `quirks` are gone). A rule a
world can change is a battle feature (below); everything else follows the generation number. The full matrix is in
battle [docs/Generations.md](../../battle/docs/Generations.md).

Where data reads the `useModern*` and bug features: `status.js` (`residualDamage` burn, `rollSleepTurns`,
`rollConfusionSelfHit`, same-type immunity), `turnOrder.js` (paralysis), `crit.js` (Focus Energy), `accuracy.js` (1/256
miss, Foresight, Blizzard in hail / snow), `typeMultipliers.js` (Ghost vs Psychic), `calcDamage.js` (Gen 1 byte wrap,
sandstorm Sp. Def), `badges.js` (Glacier Badge), `escape.js`, `catch.js` (Gen 2 status, Moon / Love Ball),
`MultiHitAttr`, `fieldAttrs.js` (`maxSpikesLayers`), `switchInAttrs.js` (ability weather; Snow Warning's
`iceWeather`) and `WeatherChangeAttr` (Hail's `iceWeather`). Attrs pass `ctx.rules ?? ctx.generation`.

## Battle features

`withFeatures(gen, overrides, dex?)` returns `{ gen, features }` (with `dex` too for a world's own species, [Dex.md](Dex.md)), which every function here accepts as its `generation`
(`genNumber` reads `gen`). `feature(generation, key)` reads one feature, falling back to the generation's default for
a plain number or `GEN_N`. The features (`BATTLE_FEATURES`: `physicalSpecialSplit`, `critStages`, `typeChart`,
`abilities`, `heldItems`, `terastallization`, `retargetFaintedTargets`, `criticalCapture`, `catchExp`, `expShare`, `badgeBoosts`,
`pickupTable`, `blackoutMoney`, `canTrainerMonBeShiny`, `shinyRate`, the `useModern*` rules, `iceWeather`, `abilityGen`,
`struggleNeverMisses`, `legendsStatus`, `trapAndWonderGuard`,
`expMultiplier`, `levelCap`, `minCatchRate`, `faithfulBugsGen1`, `faithfulBugsGen2`) and their defaults are in battle
[docs/BattleFeatures.md](../../battle/docs/BattleFeatures.md). They are the only switch for what they cover: no code checks
the generation for them, so any value works in any generation. Where data reads them:

- `getMoveDef`: `physicalSpecialSplit` (a Gen 1–3 def takes its Gen 4 category; off in Gen 4+ gives the by-type
  category) and `typeChart` (`'modern'`: moves that are Fairy in Gen 6; `'gen1'` / `'gen2'`: Fairy moves take their Gen 5
  type, Normal if new in Gen 6). Cached per feature combination.
- `getBattleSpecies`: `typeChart` (the Gen 6 typing of species that gained Fairy, or the Gen 5 typing of Fairy
  species; Normal for Fairy species new in Gen 6). Gen 1–2 species carry their Gen 3 abilities.
- `getTypeEffectiveness` / `getTypeMultipliers`: `typeChart` picks the chart in any generation (`'gen1'` pokered, `'gen2'` Gen 2–5, `'modern'` Gen 6+).
- `getCritChance` / `critMultiplier`: `critStages` (`gen1` … `gen7`), `useModernCritMultiplier`.
- `calcDamageGen1` / `calcDamageGen2` / `calcDamageGen3` / `calcDamageModern`: `physicalSpecialSplit`,
  `useModernCritMultiplier`; Gen 3+ also `useModernSpreadMultiplier`, `useModernSandstormSpDef` and
  `trapAndWonderGuard` (off: Wonder Guard blocks nothing); Gen 1 `faithfulBugsGen1`. `calcMoveDamage`: `legendsStatus`.
- `getAbility` / `abilityRunsOn` / `applyAbAttrs`: `abilities` (null when off). `getHeldItem`: Gen 1 uses the Gen 2
  table (whether items work is the engine's `heldItems` check).
- `applyBadgeBoost` / `badgeBoostCounts` (from `calcDamage*` and `getEffectiveSpeed`): `badgeBoosts`. `rollPickup`: `pickupTable`. `blackoutMoneyLoss` (the game, after a loss): `blackoutMoney`. `buildMon` (with `trainer: true`): `canTrainerMonBeShiny`. `pokemon/personality.js`: `shinyRate`. AbAttr `since` / `until` (`appliesIn`), `getAvailableAbility`, Simple (`abilityStatDelta`), Plus / Minus (the engine's partner rule) and Sturdy's Gen 5 hold: `abilityGen`.
- `splitExp`: `useModernScaledExp`, `useModernExpSplit`, `expShare`, `expMultiplier`. `hasCriticalCapture` / `rollCatch`: `criticalCapture`; `rollCatch`: `minCatchRate`. `levelCap` and `struggleNeverMisses` are read by battle only.
- Move attrs use `ctx.rules ?? ctx.generation` for move and type lookups; `FakeBattleContext` takes `opts.rules`.

## The ctx port

Attrs never touch engine objects. They receive `{ ctx, user, target, move, ... }`:

- `user` and `target` are `BattlerView`s, read-only views of a battler: hp, stats, stages, types, ability, status, `hasTag`/`getTag`, `moveSlots` (`[{ id, pp, maxPp }]`), `lastMoveId` (the move it last used this time on the field; null after a cancelled turn or a switch), `firstTurnOut` (Fake Out) and `turnDamage` (`{ physical, physicalBy, special, specialBy }`: the last physical / special move hit taken this turn and the battlerIndex that dealt it).
- `ctx` is the `BattleContextPort`. All changes go through it: `damage`, `heal`, `trySetStatus`, `cureStatus`, `changeStatStages`, `resetStatStages`, `addTag`/`removeTag`/`updateTag`, `setWeather`, `addSideCondition`, `addFieldCondition`, `reducePp(view, slotIndex, amount)` (Spite; at 0 PP the engine also ends a locked multi-turn move), `addSlotEffect(index, effect, state, {source})` / `slotEffect(index, effect)` (effects on a field position that outlast a switch: SIDE_CONDITION.FUTURE_SIGHT and WISH, with `{turns}` counted in end-of-turns; add returns false when one is pending), `message`, `rng`, `generation`, plus the read-only `moveRestriction(view, slotIndex)` (why a slot can't be selected, PP last; Sleep Talk), `partyMoveIds(view)` (Assist), the battle-only changes `setMoveSlot(view, slotIndex, moveId, {pp, maxPp, permanent})` (Mimic; Sketch with `permanent`), `transform(view, target, {moves})` and `setAbility(view, ability)` (Role Play, Skill Swap), which last until the battler leaves the field, `setItem(view, item, {permanent, knockedOff, recycled})` (Thief, Trick, Knock Off, Recycle), `uproar` (someone on the field is making an Uproar, so no one can fall asleep) and `lastMoveDamage` (the last damage any move dealt; Gen 1 Counter). `queueMove` is in the typedef but unused (called moves use the `call` trigger).
- Mostly for the Gen 4+ moves and abilities, battle's `BattleContext` also has: reads `fieldWeather`, `terrain`, `fieldTerrain`, `sideCondition`, `fieldCondition`, `activeBattlers`, `isGrounded`, `speedOf`, `queuedMove`, `commandTarget`, `memory`; changes `setTypes`, `changeForm`, `setStats`, `setStatStages`, `cureTeam`, `removeSideCondition`, `swapSideConditions`, `removeFieldCondition`, `consumeItem`, `eatBerry`, `restorePp`, `scatterCoins`, `doublePrize`; turn order and position `moveNext`, `moveLast`, `moveUp`, `instruct`, `pivot`, `swapWithAlly`, `releaseSkyDrop`; and `showAbility`. Not all of them are in the `context.js` typedef.
- `ctx.rng.int(n, label)` takes a label (such as `effectChance`, `sleepTurns`, `confusionTurns`, `multiHit`, `psywave`, `protect`, `bindTurns`, `rampageTurns`, `triAttack`, `disableSlot`, `disableTurns`, `encoreTurns`, `spitePp`, `bideTurns`, `uproarTurns`). The engine uses it to force rolls in tests. The fake ignores it.
- Messages: `trySetStatus` / `addTag` take `announceFailure` (say why it failed, for a primary status move) and `silent` (no success message). `updateTag` changes state without any event (counters such as `PROTECT_STREAK`).

battle's `BattleContext` implements the port for real battles. `FakeBattleContext` implements it in memory for tests and records every change in `ctx.log`:

```js
import FakeBattleContext from './mechanics/testing/FakeBattleContext.js';
const ctx = new FakeBattleContext({ generation: 3, rng: [0] });
const foe = ctx.addBattler({ index: 1, types: ['WATER'] });
ctx.trySetStatus(foe, 'BURNED'); // true
const fifth = ctx.addBattler({ side: 'enemy', slot: 4 }); // a horde's last foe: index 9
```

Placement: `index`, or `side` (`'player'` / `'enemy'`, or 0 / 1) and `slot` (default 0); with neither, the next
free index (0, 1, 2 …). A battler's `side` and `slot` always come from its index (battlerIndex = slot·2 + side, so
unequal sides leave gaps), and a taken index throws. `allies` / `opponents` come back in field order (ascending
index), as in the engine. The index helpers (`battlerIndexOf`, `sideOfIndex`, `slotOfIndex`, `positionOf`,
`compareFieldIndex`) and the format layouts (`FORMAT_LAYOUT`, `formatLayout`) are exported from `battleEnums.js`.

**Adjacency (triples).** `isAdjacentIndex(i, j, adjacency, slots)` says whether two field positions reach each other:
with `'all'` everyone but itself; with `'line'` (a triple) allies in neighbouring slots and the foes a slot faces
(`|slotA − (slots − 1 − slotB)| ≤ 1`), so an edge doesn't reach the far foe. The port's optional
`ctx.isAdjacent(a, b)` exposes it; attrs that act on "the foes" read it through `adjacentTo(ctx, from, list)` (no
`isAdjacent` → the list unchanged): Intimidate, Trace and `escapeBlocker` (Shadow Tag, Arena Trap, Magnet Pull).
`FakeBattleContext` takes `adjacency` (default `'all'`) and `slotsPerSide` (default 3). Move targets that reach any
battler are `OTHER` (Showdown `any`: Aerial Ace, Fly, Water Pulse …; `scripts/gen-moves.mjs` `ANY_TARGET`); the
engine limits the `NEAR_*` kinds to adjacent battlers.

**Battle rulesets** (`mechanics/ruleset.js`, on `Mechanics`). A layout is only the field (`{ player, enemy,
adjacency }`); which formats a battle may use is the world's ruleset. `defaultRuleset(gen)` gives the generation's
mainline formats (Gens 1–2 `single`; 3–4 + `double`; 5 + `triple`; 6 + `triple`, `horde`; 7+ `single`, `double`),
`formatTypes` (horde and raid wild only), empty `options`, `horde: { catchWhenOneLeft: true }` (`false`: a ball can
be thrown at any of a horde's Pokémon, not only the last one standing),
`boss: { actionsPerTurn: 1 }` and `raid: { canRun: false, turnLimit: null, faintLimit: null, reviveAfter: null,
catchOnWin: true }` (null = no limit / no revival; how the engine applies them: battle docs/BattleTypes.md#raids). `resolveRuleset(gen, overrides)` checks a world's overrides and merges them (frozen);
`rulesetRefusal(ruleset, format, type)` says why a battle isn't allowed, or null. `ALL_FORMATS` lists every
format. The engine's use: battle docs/BattleTypes.md#rulesets.

The fake applies type immunity (including the Gen 1 same-type secondary rule), Safeguard and Mist. Ability and item immunities belong to the attrs themselves.

## Attrs (M3+)

- **Move attrs (v2, `moves/attrs/`):** `getMoveDef(id, gen).attrs` is a frozen attr list built from the move's effect by `getEffectAttrs` (`effectAttrs.js`). It is `[]` for plain damage (`PLAIN_EFFECTS`) and `null` for effects not mapped (only the Z-Moves and Max Moves). Gen 1/2 effect names that pokered/pokecrystal reuse for different moves are fixed by id in `canonicalEffect` (Rest, Recover, Softboiled, Sonic Boom, Dragon Rage, Psywave, Solar Beam, Dig, Skull Bash, Sky Attack, Toxic, Teleport, Minimize, Defense Curl, Counter, Seismic Toss, Night Shade). Stat effects (`ATTACK_UP`, `SPEED_DOWN_2`, `DEFENSE_DOWN_HIT` …) are parsed from the name: UP = user, DOWN = target, `_HIT` = secondary.
- **Triggers:** the engine calls `applyMoveAttrs(trigger, params)` at fixed points in a move. Each attr runs on its own trigger(s):

  | Trigger | When | Attrs | Params they write |
  |---|---|---|---|
  | `call` | once, before `charge` and targeting | MetronomeAttr, MirrorMoveAttr, SleepTalkAttr, AssistAttr, NaturePowerAttr (`callAttrs.js`) | `callMove` (move id the engine runs instead, fresh target, no PP), `fail`, `failMessage` (MESSAGES key, e.g. `mirrorMoveFailed`) |
  | `charge` | once, after PP use and before targeting and accuracy; `charging` = charge turn, stop | ChargeAttr, BideAttr, MagnitudePowerAttr | `charging`, `fail` |
  | `use` | per target, before Protect, Substitute and accuracy | FutureAttackAttr | `handled` (skip the rest of the move for this target), `fail` ("But it failed!"); reads `p.typelessDamage()` |
  | `accuracy` | before the hit check | OhkoAttr, FirstTurnOnlyAttr, RequireAttr, EndeavorAttr, SpitUpAttr, CounterAttr, SubstituteAttr, ForceSwitchAttr, BeatUpAttr | `fail`, `failMessage` (a MESSAGES key printed with `{pokemon: user, target}`, or `sturdy`), `accuracy`, `ignoreAccuracyStages` |
  | `hits` | once, before the hit loop | MultiHitAttr, TripleKickAttr, BeatUpAttr | `hitCount`, `accuracyEachHit` |
  | `power` | per hit (`hitIndex` in), before the formula | MagnitudePowerAttr, RolloutAttr, PresentAttr, SpitUpAttr, FalseSwipeAttr, RageAttr, PursuitAttr, the variable-power attrs (Flail, Return, Hidden Power, Weather Ball …) | `power`, `moveType`, `dmgMultiplier` (folded into power in Gen 1/2), `noRandom`, `noCrit`, `leaveOneHp`, `skipDamage` |
  | `damage` | per hit, before the formula | FixedDamageAttr, OhkoAttr, CounterAttr, EndeavorAttr, BeatUpAttr | `fixedDamage`, `fixedCrit`, `ohko` |
  | `hit` | per target after damage (status moves: once per target) | status, stages, flinch, confuse, drain, heal, Rest, Protect, weather, Haze, tags, Bind, Splash | — |
  | `miss` | per target, on a miss or Protect; on type immunity only in Gen 1 (pokered) | CrashOnMissAttr, TrapAttr (Gen 1) | — (`p.estimateDamage()` gives the would-be damage) |
  | `afterMove` | once, after all hits, hit or miss | Recoil, Recharge, Rampage, Explode, Spit Up, Fury Cutter, Rollout | — |

  An `EffectAttr` (Gen 4+ moves, below) can be on any trigger.

  All param objects of one move use share `p.state` (per-use scratch, e.g. Magnitude's roll is made once and reused for every target).

- **Gen 4+ moves:** `modernPowerEffects.js` (power, damage and type), `modernStatusEffects.js` (everything else) and `gen9Effects.js` (Gen 9 and Legends: Arceus), with shared pieces in `modernShared.js`, are most of the effects of moves 355–919. Many are an `EffectAttr`: a function on a trigger, for effects only one or two moves have. They reach the whole field through `ctx.addFieldCondition` / `ctx.fieldCondition` (`FIELD_CONDITION`) and remember earlier moves in `ctx.memory`. Z-Moves and Max Moves are still `null`.
- **Secondary effects** (`secondary: true`) share one roll per `applyMoveAttrs` call, using `rollEffectChance(move.effectChance, rng, gen)`: Gen 1 `rand(256) < floor(c×255/100)+1`, Gen 2 without the +1, Gen 3+ `rand(100) < c`.
- **Return value:** `apply` returns false only when nothing happened and nothing was said; for a status move the engine then prints "But it failed!". A blocked primary status/confusion is announced by the ctx (`announceFailure`) and counts as handled.
- **Testing:** every attr is tested against `FakeBattleContext` in `attrs.test.js`. The coverage tests require attrs on every move: all of them in Gens 1–3, all but the Z-Moves and Max Moves in Gens 4–9.
- **Ability attrs:** see *Abilities (M5)* below.
- **Contact:** check the move's `CONTACT` flag with `hasFlag(move, MOVE_FLAG.CONTACT)` (`moves/flags.js`), never its category.

## Abilities (M5)

All 76 Gen 3 abilities are registered in `abilities/abilityDefs.js`, the 47 Gen 4 abilities in `abilities/gen4Abilities.js` and the 41 Gen 5 abilities in `abilities/gen5Abilities.js` (the lists match pokeplatinum's and pokebw2's `generated/abilities.txt`; `decompAbilities.test.js`). `abilities/laterAbilities.js` holds the few Gen 6+ abilities the weather needs: Desolate Land, Primordial Sea, Delta Stream (Gen 6) and Slush Rush (Gen 7). Gen 3 timing and text come from pokeemerald (`AbilityBattleEffects` in `battle_util.c` and the battle scripts); the later abilities follow the Gen 4 / Gen 5 games' behaviour and text, fitted to the Gen 3 engine. See "Gen 4 and Gen 5 abilities" below.

- **Lookup:** `getAbility(nameOrKey, gen)` accepts `'Wonder Guard'`, `'WONDER_GUARD'` or `'wonder-guard'` and returns a frozen `{id, name, gen, attrs}`. It returns null when the `abilities` battle feature is off (the default before Gen 3) and for unknown names. Every ability is known in every generation with abilities, so a Gen 3 battle can run a Gen 5 ability that a species or team gives a Pokémon; `def.gen` is the generation that introduced it. `getAvailableAbility(key, rules)` returns the def only when `def.gen` ≤ the `abilityGen` feature: for abilities the battle adds on its own (PokeRogue passives), not a species' own ability. `abilityRunsOn(key, hook, gen)` lets the engine skip hooks an ability doesn't use. `GEN3_ABILITY_KEYS`, `GEN4_ABILITY_KEYS`, `GEN5_ABILITY_KEYS`, `LATER_ABILITY_KEYS` list each group's keys and `ABILITY_KEYS` all of them.
- **Dispatch:** `applyAbAttrs(hook, params, ability = params.holder.ability)` runs each attr on the hook. For an attr whose `canApply` passes, it calls `ctx.showAbility(holder, id)` (the `ability:show` popup, battle [docs/Events.md](../../battle/docs/Events.md#battler-changes)) unless the attr has `static showAbility = false` (or was made with `showAbility: false`), then calls `apply`. It sets `params.hook` and `params.ability`, and returns true when any attr applied. Ability suppression and PokeRogue passives are the engine's job: to run a passive, pass `ability` explicitly. Helpers: `hasAbility(view, key)` and `fieldHasAbility(ctx, from, key)` check the passive too.
- **Generation of a behaviour:** an attr can carry `since` / `until` (generation numbers, both inclusive) for a behaviour an ability gained or lost. They are read against the `abilityGen` battle feature (3–9, default the battle's generation, 3 at the least), not the battle's generation, so a Gen 3 battle can run later abilities and a world sets one number to pick an era. `attr.appliesIn(rules)` checks it; `applyAbAttrs`, `abilityRunsOn` and `abilityBlocks` skip an attr out of range. Lightning Rod's `TypeAbsorbStatAbAttr` is `{ since: 5 }`. A changed behaviour is two attrs, one `until: N - 1` and one `since: N`. battle's docs/gen4/abilities.md and docs/gen5/abilities.md list every ability that changes in those generations (generated from the attrs).
- **Attrs** extend `AbAttr`. Each has a `static defaultTrigger` (one hook or a list) and `canApply(p)` / `apply(p)`. A blocking attr sets `p.blocked = true`.
- **Markers:** `FormulaAbAttr(where)` marks an ability that is handled inside a formula or a move attr, and records where. `NoBattleEffectAbAttr(note)` marks an ability that only works outside battle (Illuminate, Pickup, Stench before Gen 5, Honey Gather, Multitype).

### Hooks

| Hook | When (pokeemerald) | Params | Abilities |
|---|---|---|---|
| `switchIn` | Switch-in effects; at battle start, once per lead in speed order (`battleStart: true`) | — | Drizzle, Drought, Sand Stream, Cloud Nine / Air Lock (message), Truant (reset) |
| `pendingSwitchIn` | After every action, for battlers with a pending effect: pass 0 then pass 1 (`pass`) | `pass` | Intimidate (0), Trace (1; stays pending with no foe to copy) |
| `formCheck` | After weather changes and switch-ins | — | Forecast |
| `moveBlock` | Attack canceler, after PP use, before Protect | `user`, `move` | Soundproof |
| `statusMoveBlock` | Inside a status move's script, at `stage` = `beforeSubstitute` / `afterSubstitute` / `afterStatRaise` / `afterAccuracy` | `user`, `move`, `stage` | Immunity, Limber, Own Tempo, Insomnia / Vital Spirit, Water Veil, Oblivious |
| `absorb` | After the hit roll and Protect, before damage | `user`, `move`, `moveType` | Volt Absorb, Water Absorb, Flash Fire |
| `preExplode` | Self-Destruct / Explosion, after PP use; run on every battler, the user included | `user`, `move` | Damp |
| `preStatus` | Inside `ctx.trySetStatus`, before the "already has a status" check | `status`, `source`, `announce`, `secondary`, `certain`, `byAbility`, `sourceAbility` | Status immunities, Leaf Guard, Shield Dust |
| `afterStatus` | After a status is set by another battler | `status`, `source` | Synchronize |
| `preTag` | Inside `ctx.addTag` when another battler is the source | `tag`, `source`, `announce`, `secondary` | Own Tempo, Inner Focus, Oblivious, Shield Dust (flinch) |
| `preStatDrop` | Inside `ctx.changeStatStages` for a drop caused by another battler | `stat`, `source`, `certain`, `messageShown`, `secondary` | Clear Body, White Smoke, Hyper Cutter, Keen Eye, Shield Dust, Big Pecks |
| `afterStatDrop` | After `ctx.changeStatStages` lowered a stat, when another battler caused it | `source`, `stats` (the stages that changed) | Defiant |
| `afterHit` | Move end, per hit: target Synchronize → contact abilities → `cureCheck` → attacker Synchronize | `user`, `move`, `moveType`, `damage`, `behindSubstitute`, `crit`, `physical` | Static, Poison Point, Flame Body, Effect Spore, Rough Skin, Cute Charm, Color Change, Aftermath, Anger Point (`crit`), Cursed Body, Illusion (breaks), Iron Barbs, Justified, Mummy, Pickpocket, Rattled, Weak Armor (`physical`) |
| `afterAttack` | Move end, after the target's `afterHit`, on the **attacker** (holder = user) when it hasn't fainted | `target`, `move`, `moveType`, `damage`, `behindSubstitute` | Moxie (the target fainted), Poison Touch, Stench (Gen 5) |
| `afterFlinch` | The holder flinched (after "X flinched!") | — | Steadfast |
| `cureCheck` | After any status change (pokeemerald ABILITYEFFECT_IMMUNITY) | — | Immunity, Limber, Insomnia, Vital Spirit, Magma Armor, Water Veil, Own Tempo, Oblivious |
| `endTurn` | Per battler with HP, after Ingrain and before held items | — | Rain Dish, Shed Skin, Speed Boost, Truant (flip), Dry Skin, Ice Body, Solar Power, Hydration, Bad Dreams, Slow Start (count), Harvest, Healer, Moody, Zen Mode |
| `beforeMove` | After the sleep / freeze checks, before recharge | — | Truant ("is loafing around!") |
| `switchOut` | On switching out | — | Natural Cure, Regenerator |

`switchIn` also runs Download, Anticipation, Forewarn, Frisk, Imposter, Illusion, Slow Start, Snow Warning, the primal weathers (Desolate Land, Primordial Sea, Delta Stream) and the announcements (Pressure from Gen 4, Mold Breaker, Turboblaze, Teravolt, Unnerve); `formCheck` runs Flower Gift; `moveBlock` runs Telepathy; `absorb` runs Motor Drive, Sap Sipper, Storm Drain (Gen 5), Lightning Rod (Gen 5) and Dry Skin.

**Mold Breaker** (and Turboblaze / Teravolt): the engine passes `moldBreaker: true` on the hooks a Mold Breaker user's move reaches (`moveBlock`, `statusMoveBlock`, `absorb`, `afterHit`, and the target's `preStatus` / `preTag` / `preStatDrop` through ctx), and its `runAbility` then skips every ability in `Mechanics.IGNORABLE_ABILITIES`. Formulas use `targetAbilities(attacker, defender)` (`mechanics/abilityDamage.js`), which drops an ignorable defender ability when the attacker has a Mold Breaker. `abilityBlocks` (look-ahead) does not see it: the engine skips that check for a Mold Breaker user.

### Status, tag and stat-drop options

`trySetStatus`, `addTag` and `changeStatStages` take these options, which feed the ability hooks:

- **`fromSecondary`:** the effect is a move's secondary effect. A block is silent unless the effect is also `certain`.
- **`certain`:** a secondary effect that always happens (pokeemerald `MOVE_EFFECT_CERTAIN`), so a block is announced.
- **`byAbility`, `sourceAbility`:** an ability caused the effect (Static, Synchronize, Intimidate). Safeguard and Shield Dust don't stop it. When an immunity blocks it, the text is "{ATK}'s {ABIL} prevents {DEF}'s {ABIL} from working!" (`abilityPreventsAbility`).
- **`ignoreMist`:** used by Intimidate (`STAT_CHANGE_NOT_PROTECT_AFFECTED`).
- **`replaceTemporary`:** an option on `setWeather`. Ability weather replaces the same weather when that weather came from a move.

### Weather (`src/weather.js`)

Keys are data `WEATHER`: the Gen 3 four, `FOG` (Gen 4), the primal `HARSH_SUN`, `HEAVY_RAIN`, `STRONG_WINDS`
(Gen 6: Desolate Land, Primordial Sea, Delta Stream) and `SNOW` (Gen 9). `LIGHT_FOG`, `WIND` and `ASH` are
Spriteworld's own and come only from the map. A map's weather works in every generation. Rules read families, not keys:

- `isSunny` (sun, extremely harsh sunlight), `isRainy` (rain, heavy rain), `isIcy` (hail, snow), `isPrimalWeather`
  (the three primal weathers), `isLowLight` (Solar Beam halved), `isWeather` (any but none), `weatherIs(weather,
  wanted)` for an ability's or form's weather.
- `weatherFor(weather, holdEffect)`: a Utility Umbrella holder ignores sun and rain. Formulas pass each side's hold effect.
- `weatherTurns(weather, holdEffect)`: 8 turns with the weather's rock (`WEATHER_ROCKS`), else 5.
- `weatherChangeBlocked(current, next)`: only a primal weather replaces a primal weather. `ctx.setWeather` returns
  false when blocked; `WeatherChangeAttr` and `WeatherOnSwitchInAbAttr` print `primalWeatherBlockText(current)`.
- `primalWeatherBlocksMove(weather, moveType, damaging)`: the message key when heavy rain stops a damaging Fire move
  or extremely harsh sunlight a Water one (the engine fails the move after its PP is used).
- `PRIMAL_WEATHER_ABILITIES`: each primal weather and the ability that keeps it up. battle's
  `tryClearPrimalWeather` ends the weather after a switch-out or faint when no battler with that ability is left.
- Fog cuts accuracy by 30% and light fog by 10% (`FOG_ACCURACY`; pokeplatinum's fog is 40%).
- `mapWeatherDamageMod(weather, moveType, attacker)`: a Pokémon on the ground (no Flying type or Levitate) does 35%
  less damage in wind; Fire moves do 10% more in ash. Ash also hurts all but Fire types each turn, with a 10% chance of
  a burn (`ASH_BURN_CHANCE`).
- Strong winds: `getTypeMultipliers(..., { strongWinds })` drops Flying's ×2; the damage result has `weakenedByWinds`.
- Features: `useModernSandstormSpDef`, `useModernBlizzard`, `iceWeather` (battle
  [docs/BattleFeatures.md](../../battle/docs/BattleFeatures.md)); which weathers each generation has:
  [docs/Generations.md](../../battle/docs/Generations.md#core-rules).
- Later held items (`items/held/later.js`): the four rocks (Gen 4), Safety Goggles (Gen 6), Utility Umbrella (Gen 8),
  each found by `getHeldItem` from its generation on.
- Everything here is on the `Mechanics` namespace; the package root also exports `WEATHER`. The engine's
  `weather:set` / `weather:tick` / `weather:end` events carry these keys (battle
  [docs/Events.md](../../battle/docs/Events.md#weather-side-and-slot-conditions)).

### Abilities handled in formulas and move attrs

| Ability | Where |
|---|---|
| Blaze, Overgrow, Torrent, Swarm, Guts, Huge Power, Pure Power, Hustle, Marvel Scale, Plus, Minus, Thick Fat, Flash Fire (boost), Wonder Guard, Levitate | Damage calc |
| Battle Armor, Shell Armor | `mechanics/crit.js` |
| Compound Eyes, Sand Veil, Hustle | `mechanics/accuracy.js` |
| Chlorophyll, Swift Swim, Sand Rush, Slush Rush | `mechanics/turnOrder.js` |
| Arena Trap, Shadow Tag, Magnet Pull, Run Away | `escapeBlocker` (Teleport, and the engine's run and switch checks, the AI's included; the trapping three are off without the `trapAndWonderGuard` feature) and `mechanics/escape.js` (Run Away) |
| Serene Grace | `MoveAttr.rollChance` doubles the effect chance (Gen 3+) |
| Liquid Ooze | `DrainAttr`, which deals damage to the drainer instead of healing it: "It sucked up the liquid ooze!" Dream Eater is exempt. The engine handles Leech Seed |
| Rock Head, Sturdy, Sticky Hold, Suction Cups | Their move attrs |
| Early Bird, Pressure, Lightning Rod redirection, Soundproof (Uproar) | Engine |
| Lightning Rod (`abilityGen` 5+) | `TypeAbsorbStatAbAttr` on `absorb`: any Electric move aimed at the holder is blocked, Sp. Atk +1 ("raised its SP. ATK!"), at +6 "made X ineffective!" |

`abilities/abilities.test.js` covers the registry and checks that every ability in the Gen 3 dex resolves. It also has a test for each attr. `abilities/gen45Abilities.test.js` covers the Gen 4 / Gen 5 abilities and the `since` / `until` versions.

### Gen 4 and Gen 5 abilities

Each one is an attr list like the Gen 3 ones. The `abilityGen` feature picks the version (Gen 4 Storm Drain only redirects; from Gen 5 it also absorbs). Where they live:

| Ability | Where |
|---|---|
| Adaptability, Analytic (`lastToMove`), Defeatist, Dry Skin (Fire ×1.25), Filter / Solid Rock, Flare Boost, Flower Gift, Friend Guard (`allyAbilities`), Heatproof, Infiltrator, Iron Fist (`punch`), Multiscale, Reckless, Rivalry (`gender`), Sand Force, Scrappy, Sheer Force (`sheerForce`), Slow Start (`slowStart`), Sniper, Solar Power, Technician, Tinted Lens, Toxic Boost, Unaware | Damage calc (`pokemon/utilities/calcDamage.js`, `mechanics/abilityDamage.js`); the named inputs come from the engine |
| Simple, Contrary | `abilityStatDelta(delta, ability, gen)`: Gen 4 Simple doubles the stage when it is read (`readStage`), Gen 5 Simple doubles the change; Contrary inverts it. `ctx.changeStatStages` applies it |
| Super Luck | `mechanics/crit.js` (`attackerAbility`) |
| No Guard, Tangled Feet, Snow Cloak, Unaware, Victory Star, Wonder Skin | `mechanics/accuracy.js` |
| Quick Feet, Sand Rush, Slow Start, Stall, Unburden, Prankster | `mechanics/turnOrder.js` (`abilityPriority(ability, move)`: Prankster +1 for status moves; Stall moves last in its bracket) |
| Skill Link | `MultiHitAttr`: 2–5 hit moves hit 5 times without a roll |
| Sheer Force | `MoveAttr.rollChance`: no secondary effects |
| Heavy Metal, Light Metal | `powerAttrs.js` weight (Low Kick, Grass Knot) |
| Gluttony | `restoreAttrs.js` pinch Berries: eaten at half HP instead of a quarter |
| Klutz, Unnerve | battle `itemWorks(battle, battler)` (`items/heldItems.js`): no held item works under Klutz (or Embargo and Magic Room); no Berry works while an opponent has Unnerve |
| Magic Guard | Weather immunity attr + engine `ctx.damage`: only a move's direct damage hurts it (no recoil, poison, burn, Leech Seed, weather, ability damage) |
| Magic Bounce | Engine: status moves aimed at the holder bounce back as Magic Coat's do ("bounced back by MAGIC BOUNCE!") |
| Normalize | Engine: the holder's moves are Normal type (and Lightning Rod / Storm Drain do not draw them) |
| Poison Heal | Engine poison step: heals maxHP/8 instead of taking damage (the Toxic counter still climbs) |
| Storm Drain, Lightning Rod redirection | Engine targeting: Storm Drain draws one-target Water moves from any battler but the user; Lightning Rod does from `abilityGen` 4 |
| Sturdy (`abilityGen` 5) | Engine: at full HP the holder survives a hit with 1 HP ("endured the hit!"), unless the attacker has a Mold Breaker |
| Multitype, Honey Gather | No battle effect (Multitype's type comes from the species form) |

### PokeRogue passives

A passive is a second ability that works next to the Pokémon's own (a PokeRogue extra; battle docs/BattleTypes.md
"Passives"). data supplies the table and lets every ability check see the passive; the engine decides who has one and
runs its hooks.

- **Table:** `getSpeciesPassive(speciesId, form)` is PokeRogue's `passives` for the species (an upper-snake key, or
  null). The engine reads it with `getAvailableAbility`: an ability data doesn't have, or one later than the
  battle's `abilityGen`, gives no passive.
- **Views:** a `BattlerView` has `passive` (a key or null). `abilityIs(view, key)` (`mechanics/util.js`) is true when
  the ability or the passive is `key`; `is()` accepts a list. The attrs that compared `ability` directly (Rock Head,
  Liquid Ooze, Sturdy's OHKO block, Insomnia / Vital Spirit vs Rest, Serene Grace, Sticky Hold, Suction Cups, Run Away,
  Levitate, the trapping abilities, Oblivious, Truant, the Intimidate blockers) use it, so either slot counts.
- **Formulas:** `calcMoveDamage`'s `attacker.ability` / `defender.ability`, crit's and accuracy's ability inputs, and
  turn order's take a key or a list (`[ability, passive]`); each ability in the list applies.
- **Look-ahead:** `abilityBlocks([ability, passive], effect, gen)` is true when either blocks.
- `FakeBattleContext` views take `passive`, and its `abilityBlocks` runs both.

## Held items (M6a)

`items/held/`. The tables are generated from the decomps (`scripts/gen-held-items.mjs`): Gen 3 from pokeemerald
`src/data/items.h`, Gen 2 from pokecrystal `data/items/attributes.asm`, with Gen 2 effects mapped onto the
pokeemerald hold-effect vocabulary. Gen 1 has no held items; Gen 4+ uses the Gen 3 table with `gen4Changes` (type
boosters 20%, Sitrus Berry a quarter of max HP: `param` 25 with `percent`, read by `restoredHp`), plus the hand-written
`later.js` (`HELD_ITEMS_LATER`: the weather rocks, Safety Goggles, Utility Umbrella).

- **Lookup:** `getHeldItem(item, gen)` → frozen `{id, name, holdEffect, param, berry, attrs}` or null.
  `normalizeItemId` accepts any spelling ("King's Rock", `KINGS_ROCK`, `kings-rock`, Gen 2 `BRIGHTPOWDER`).
  `heldItemName(item, gen)` is the in-game name; `heldItemRunsOn(item, hook, gen)` lets the engine skip hooks.
- **Formula-only effects** (type boosters, Choice Band ×1.5, Light Ball, Thick Club, Scope Lens, BrightPowder,
  Quick Claw, Lucky Egg, Macho Brace, Smoke Ball …) have no attrs: the mechanics read `holdEffect` / `holdParam`
  from the BattlerView.
- **Damage items in Gen 4+** (`calcDamageModern`, after pokeemerald-expansion): type boosters raise the move's power
  rather than the stat, Light Ball doubles Attack as well as Sp. Atk, and Soul Dew becomes a ×1.2 power boost for
  Psychic and Dragon moves in Gen 7. Explosion and Self-Destruct halve Defense up to Gen 4.
- **Dispatch:** `applyHeldItem(hook, params, item)` runs the hold effect's `HeldItemAttr`s (same shape as AbAttr
  v2). Attrs change state only through ctx; an item used up goes through `ctx.consumeItem(view)`, which also sets
  `usedItem` for Recycle. Other ctx calls: `ctx.restorePp(view, slot, amount)`, `ctx.doublePrize()`.

| Hook | When | Params | Hold effects |
|---|---|---|---|
| `leftovers` | End of turn (Gen 3 ENDTURN_ITEMS1; Gen 2 HandleLeftovers) | `moveTurn` | LEFTOVERS |
| `ppRestore` | End of turn, after `leftovers` (Gen 2 HandleMysteryberry) | `moveTurn` | RESTORE_PP |
| `endTurn` | Gen 3: ENDTURN_ITEMS1 (`moveTurn` false) and ITEMS2 / after each action, battler 0 only (`moveTurn` true). Gen 2: HandleHealingItems | `moveTurn` | HP, pinch, status and confusion berries, Lum, White Herb, Mental Herb |
| `moveEnd` | After every move, for every battler (MOVEEND_ITEM_EFFECTS_ALL) | — | Status and confusion berries, Lum, White Herb, Mental Herb |
| `afterMove` | After the holder used its chosen move (MOVEEND_CHOICE_MOVE) | `move` | CHOICE_BAND (lock) |
| `afterDamage` | Once per move, for the attacker, with its last target (MOVEEND_KINGSROCK_SHELLBELL) | `target`, `move`, `damage`, `behindSubstitute` | FLINCH, SHELL_BELL |
| `preventFaint` | A hit that would KO, after Endure (Cmd_adjustnormaldamage); also Future Sight | `damage`, out `hungOn` | FOCUS_BAND |
| `switchIn` | Gen 3 switch-in (battle start in speed order). Gen 2: before each turn's commands | `battleStart` | RESTORE_STATS, DOUBLE_PRIZE, BERSERK_GENE |

Gen 3 HP berries (Oran, Sitrus, pinch berries, Leppa) need `!moveTurn`, so in pokeemerald they act only at the end
of the turn. Gen 2 uses 0–255 params for rolls (Focus Band, King's Rock); Gen 3 uses percent. Rng labels:
`focusBand`, `kingsRock`, `starfBerry`, `confusionTurns`.

## Bag items (M6b)

`items/battle/battleEffects.js` says what each bag item does when the player uses it in battle. The tables are
written by hand from the decomps, one per generation:
- Gen 4+: the Gen 3 table, but Sitrus Berry heals `hp: 'quarter'` of max HP.
- Gen 3: pokeemerald `item_effects.h`, plus each item's `battleUseFunc` in `items.h`.
- Gen 2: pokecrystal `item_effects.asm` and `data/items/heal_*.asm`.
- Gen 1: pokered `item_effects.asm`.

`battleEffects.test.js` parses the two pokeemerald files and checks the Gen 3 table against them. The check is
skipped when the decomps are missing. Balls are handled separately (M6c).

- **Lookup:**
  - `getBattleItemEffect(item, gen)` returns a frozen `{id, gen, use, hp, revive, cure, cureLabel, pp, ppOne,
    stages, focusEnergy, mist, xAccuracy}`, or null when the item has no battle use.
  - `use` is one of:
    - `medicine` and `pp`: pick a party member.
    - `stat`: acts on the active battler.
    - `escape`: Poké Doll and Fluffy Tail; wild battles only.
  - `bagItemName(item, gen)` gives the display name ("POKé DOLL"; Gen 1/2 "ELIXER").
  - `BaseItem#getEffect(gen)` reads the same table.
- **Would it work?**
  - `battleItemOutcome(effect, target, {generation, moveIndex})` returns `{hp, cure, pp, stat}`: what the item
    would change.
  - `battleItemFails(...)` is true when the item would do nothing ("It won't have any effect."). In that case the
    item is kept and the command is refused.
  - `target` is a plain object: `{hp, maxHp, status, active, confused, infatuated, moves, stages, focusEnergy,
    mist, xAccuracy}`.
- **Generation rules:**
  - Revive works only on a fainted Pokémon. HP items fail at full HP or on a fainted Pokémon.
  - Full Restore at full HP still cures a status.
  - Confusion and infatuation can only be cured on the battler on the field.
  - Full Heal ends confusion from Gen 2 on.
  - Gen 2 quirk: Burnt Berry thaws and Ice Berry heals a burn.
  - Gen 3: X items (X Accuracy too) fail at +6, and Dire Hit and Guard Spec fail when already in effect.
  - Gen 2: Dire Hit, Guard Spec and X Accuracy fail when already set. X stat items are always used up.
  - Gen 1: no stat item ever fails.
  - X Accuracy is a +1 accuracy stage in Gen 3. In Gen 1/2 it is the `VOLATILE.X_ACCURACY` flag, and moves
    skip the accuracy roll.

## Magic Coat, Snatch, Follow Me

The attrs only set a VOLATILE tag (`MAGIC_COAT`, `SNATCH`, `CENTER_OF_ATTENTION`) that lasts until the end of the
turn; Magic Coat and Snatch fail when `p.lastToMove` (pokeemerald Cmd_trysetmagiccoat / Cmd_trysetsnatch). The
engine acts on them: a `MAGIC_COAT`-flagged move is bounced back, a `SNATCH`-flagged move is stolen by the first
snatcher in turn order, and single-foe moves go to the foe with `CENTER_OF_ATTENTION`. The move flags decide what
can be bounced or snatched, so keep them matching pokeemerald `battle_moves.h`.

## Moves that use another move

Metronome, Mirror Move, Sleep Talk, Assist and Nature Power run on `call`. The attr picks a move id (`p.callMove`)
or fails; the engine prints "X used <called>!" and runs it as the user with a fresh target and no PP. The called
move is not the user's last-used move (Encore, Disable, Torment see the caller) and is never recorded for Mirror
Move. Exclusion lists by gen (Gen 4+ uses Gen 3's):

- Metronome: Gen 1 skips Metronome and Struggle; Gen 2 adds Sketch, Mimic, Counter, Mirror Coat, Protect, Detect,
  Endure, Destiny Bond, Sleep Talk, Thief and moves the user knows; Gen 3 (`sMovesForbiddenToCopy`) adds Follow Me,
  Snatch, Helping Hand, Covet, Trick and Focus Punch instead of the known-moves rule. `metronomeMoves(gen, user)`
  is the pick list (rng label `metronome`).
- Mirror Move: Gen 3 uses `lastTakenMoveId` ("The MIRROR MOVE failed!" when none); Gen 1/2 the foe's last move
  (Gen 1 not Mirror Move; Gen 2 not a move the user knows).
- Sleep Talk: fails awake; skips two-turn moves; Gen 3 also the callers, Focus Punch, Uproar and moves blocked by
  `ctx.moveRestriction` other than PP; Gen 2 also Sleep Talk and the disabled move.
- Assist: other party members' moves (fainted included), minus the callers and the Gen 3 forbidden list.
- Nature Power: `NATURE_POWER_MOVES[terrain]`, Swift indoors, with "NATURE POWER turned into X!".

## Moves that copy from the target

`copyAttrs.js`, on `hit` (false = "But it failed!"). The `hit` params carry `moveIndex`, the slot the move was
chosen from; Mimic and Sketch write there (their own slot when Sleep Talk called them). A target's Substitute stops
Mimic and Sketch first (`moves/substitute.js`); the others ignore it.

- Mimic: Gen 3 copies the target's `lastMoveId` with min(PP, 5); fails on none, Metronome, Struggle, Sketch, Mimic,
  a known move, or a transformed user. Gen 2: 5 PP, fails on none, Struggle or a known move. Gen 1: a random move
  of the target's (rng label `mimic`; the player picks on cartridge), keeping Mimic's PP.
- Sketch: the target's last move for good, with full PP; fails on none, Struggle, Sketch, a known move; Gen 3 when
  the user is transformed, Gen 2 when the target is.
- Transform: species, stats but HP, stat stages, types, IVs, Gen 3 ability, and the moves at min(PP, 5) (5 in
  Gen 1/2); sets TRANSFORMED and clears Disable. Fails on a transformed target (Gen 2+). The name stays the user's.
- Role Play copies the target's ability (fails on none or Wonder Guard); Skill Swap swaps them (fails when neither
  has one or either has Wonder Guard).

## Moves that move held items

`itemMoveAttrs.js`, on `hit`. Items are the battler's `item` ids; BattlerView adds `knockedOff` and
`usedItem` (the last held item it used up). Sticky Hold (with an item to take) stops Thief, Knock Off and Trick with
"X's STICKY HOLD made <move> ineffective!" (Trick sets `p.silentFail`, so no "But it failed!").

- Thief / Covet (after damage, even on a fainted target, not through a Substitute): an item-less user takes the
  target's item for good. Gen 3: never the enemy side, not a knocked-off user, not Mail or the Enigma Berry. Gen 2:
  both sides, not Mail; "X stole ITEM from its foe!".
- Knock Off (after damage, not on a fainted target or through a Substitute): the item is gone for the battle
  (`knockedOff`), back afterwards.
- Trick: swaps items for good. Fails for the enemy side, a knocked-off battler on either side, no items at all, or
  Mail / Enigma Berry; a Substitute stops it first (`moves/substitute.js`).
- Recycle: an item-less user gets its `usedItem` back (and it is cleared).

## Switching and fleeing (Roar, Teleport, Baton Pass, Pursuit, Beat Up)

`attrs/switchMoveAttrs.js`. The ctx port gains:

- `battleType` (`'wild'` / `'trainer'`) and `hasReplacement(view)` (a benched Pokémon that can battle).
- `canFlee` (optional boolean): Teleport and Roar / Whirlwind may end the battle. Unset means `battleType === 'wild'`;
  the engine sets it false in boss battles, so those attrs take the trainer path.
- `pivot(view)`: from Gen 8 Teleport switches its user out with it, except a wild Pokémon's, which still flees.
- `forceSwitch(view)`: Roar / Whirlwind drag a random benched Pokémon in (rng label `forceSwitch`); the port prints
  "X was dragged out!" itself, before entry hazards, and returns the newcomer's view (null if none).
- `endBattle(view)`: `view` leaves a wild battle and the battle ends (`run` for the player's Pokémon, `fled` for the
  wild one).
- `batonPass(view)`: the engine switches right after the move; the replacement keeps the stat stages and the
  pokeemerald SwitchInClearSetData volatiles.
- `shedTail(view)`: as `batonPass`, but only the Substitute goes to the replacement.
- `revivalBlessing(view)`: the user's trainer picks a fainted party member to bring back with half its HP.
- `faintCount(view)`: how many times a Pokémon on the user's side has fainted this battle (Last Respects).
- `partyMembers(view)` (Beat Up, party order, the user included), `rollCrit(user, target, move)` (label `crit`) and
  `damageRoll()` (Gen 1/2 random factor 217–255, label `damageRoll`).

`forceOutLevelCheck(ctx, userLevel, targetLevel, gen)` (label `forceOut`) is the Roar / Teleport level check;
`escapeBlocker(ctx, user, { switching })` is Gen 3 IsRunningFromBattleImpossible: Teleport, and the engine's run and
(with `switching`) switch checks. Ghost types are always free from Gen 6. With the `trapAndWonderGuard` battle feature off it
skips the trapping abilities (and the damage calc skips Wonder Guard); trapping moves still hold.

New move-param flags the engine honours: `p.state.pursuitSwitch` (set by the engine; PursuitAttr doubles damage),
`p.deferAccuracy` + `p.accuracyEachHit` + `p.missContinues` (Gen 2 Beat Up rolls accuracy per strike after its
text; a miss skips that strike), `p.noHitCountText`, `p.fixedCrit` (crit flag for `p.fixedDamage`), `p.fail` from a
`hits` attr ("But it failed!"). `beatUpDamage({attack, defense, level, power, crit, helpingHand, roll}, gen)` is in
`mechanics/beatUp.js`.

## Typeless damage (Future Sight)

`calcMoveDamage({ ..., typeless: true }, gen)` stops after the base damage (+2): no crit, STAB, weather-type, type
effectiveness or random factor. Gen 3 keeps Helping Hand (pokeemerald Cmd_trysetfutureattack). The engine stores it
when the move is used and applies the random factor when it lands with `applyDamageRandom(dmg, roll, gen)` (Gen 1/2:
× roll/255 for damage ≥ 2; Gen 3: × (100 − roll)%).

## Terastallization

`mechanics/tera.js` (the `terastallization` battle feature; Showdown's rules). A Terastallized attacker's
`DamageSide` carries `teraType` (a type key or `STELLAR`), `baseTypes` (its types before) and, for Stellar,
`stellarBoost` (the move's type hasn't had its one-time boost). Every damage formula takes STAB from
`teraStabMod(attacker, moveType, abilities)`: unchanged without `teraType`; ×1.5 for the Tera type and the old types,
×2 when they match, Adaptability ×2 / ×2.25 on the Tera type only; Stellar ×2 / ×4915⁄4096 for a boosted move.
`teraPowerFloor(power, attacker, move)` raises a Terastallized attacker's moves of its types under 60 power to 60
(not raised priority, multi-hit or worked-out power); the engine applies it before the formula. A view with
`teraType` can't change type: Camouflage / Conversion / Conversion 2 fail, Color Change doesn't apply, and
`ctx.setTypes` returns false.

## Gen 1/2 quirks (M4e)

- **Partial trapping:** `TrapAttr` triggers on `hit` and `miss`. Gen 1 clears the target's RECHARGING (even on a miss)
  and, on a hit, puts VOLATILE `BINDING` `{left, damage, moveId, targetIndex}` on the user (label `bindTurns`: r & 3,
  rerolled once when ≥ 2, so 2–5 attacks). The engine repeats the attack and stops the target. Not blocked by a
  Substitute in Gen 1 (`blockedBySubstitute` false): it stores `p.substituteDamage`, the full damage, as pokered
  AttackSubstitute leaves wDamage unchanged. Gen 2+ put BOUND on the target, never through a Substitute.
- **Residual damage:** `residualDamage('TOXIC', maxHp, gen, n)` is `max(1, maxHp/16) × n` in every gen. The Gen 1/2
  per-action timing and the Gen 1 Leech Seed / Toxic glitch (`faithfulBugsGen1`) live in battle's `ResidualPhase`.
- **Substitute:** `SubstituteAttr.cost(maxHp, gen)`: Gen 1 has no minimum and fails only when HP < cost.
  `substituteBlock(def, 1)` returns `'unaffected'` for poison, `'fail'` for confusion, `'miss'` for stat drops, else null.
- **Rage:** `RageAttr` also runs on `power`; in Gen 2 it sets `p.rageMultiplier` = RAGE counter + 1, which
  `calcDamageGen2` applies after type effectiveness (cap 0xFFFF), before the random factor.

## Generated data

The decomp data lives in the normal data files; the generators rewrite only their own fields, so hand edits elsewhere survive. Re-run after decomp changes, from data/ (decomps default to `decomps/`). Each is idempotent.

The decomps are git submodules in `data/decomps/`, shallow (`git submodule update --init` after cloning; `git submodule update --remote decomps/<name>` to move one to its latest commit, then re-run its generators and review the diff):

| Folder | Repo | Used for |
|--------|------|----------|
| `pokered` | [pret/pokered](https://github.com/pret/pokered) | Gen 1 species, learnsets, moves |
| `pokecrystal` | [pret/pokecrystal](https://github.com/pret/pokecrystal) | Gen 2 species, learnsets, moves, type chart, held items |
| `pokeemerald` | [pret/pokeemerald](https://github.com/pret/pokeemerald) | Gen 3 species, learnsets, moves, abilities, type chart, items |
| `pokefirered` | [pret/pokefirered](https://github.com/pret/pokefirered) | FRLG dex, FRLG level-up learnsets, Gen 3 machines, tutors and egg moves, Pokédex text |
| `pokeplatinum` | [pret/pokeplatinum](https://github.com/pret/pokeplatinum) | DP / Platinum dexes, Gen 4 learnsets, Pokédex text |
| `pokeheartgold` | [pret/pokeheartgold](https://github.com/pret/pokeheartgold) | HGSS dex, gen_4 |
| `pokebw2` | [fuddlesworth/pokebw2](https://github.com/fuddlesworth/pokebw2) (not pret) | BW / B2W2 dexes, gen_5 battle fields, Gen 5 learnsets, Pokédex text |
| `pokeemerald-expansion` | [rh-hideout/pokeemerald-expansion](https://github.com/rh-hideout/pokeemerald-expansion) (not pret) | gen_5 … gen_9 types / stats, Gen 6–7 dexes, Gen 8–9 abilities, Gen 6–9 learnsets, wild held items, ability text |
| `pokemon-showdown` | [smogon/pokemon-showdown](https://github.com/smogon/pokemon-showdown) (not a decomp) | Champions dex, formes |

| Script | Writes | Generated part |
|---|---|---|
| `scripts/gen-passives.mjs [pokerogue]` | `src/pokedex/passives.js` | Whole file: PokeRogue `src/data/balance/species/generation-0N.ts` `passives` (one key, or a `{ formIndex: key }` map) by national dex number (1–1025; PokeRogue's regional species ids left out). pokerogue defaults to `../../pokerogue.dev.xlink.cybershade.org` |
| `scripts/gen-moves.mjs [decomps] [pokerogue]` | `src/moves/moveTable.js`, `src/moves/genOverrides.js` (gen 1–3) | Table rows: `target`, `flags`, `priority`, `critStage`, `effect`, `effectChance` (latest-gen base, from PokeRogue + pokeemerald). Gen 1–3 overrides: those keys + `effectThreshold`, only where the gen differs from the base. Both files re-emitted through `scripts/lib/moveFile.mjs` |
| `scripts/gen-level-up-learnsets.mjs [decomps]` | `src/learnsets/levelUp/gen{1–9}.js`, `gen3FireRed.js`, `gen3LeafGreen.js` | Whole files: pokered `evos_moves.asm` plus each `base_stats/*.asm` "level 1 learnset" (the starting moves, as level-1 entries), pokecrystal `evos_attacks.asm`, pokeemerald `level_up_learnsets.h` (pokefirered's for FireRed and LeafGreen) + `level_up_learnset_pointers.h`; Gen 4 pokeplatinum and Gen 5 pokebw2 `res/pokemon/<species>/data.json`; Gen 6–9, which have no decomp, pokeemerald-expansion's per-game lists (`tools/learnset_helpers/porymoves_files`: ORAS, USUM + Let's Go, SwSh + BDSP, SV). Moves are matched by name to `moveTable.js`; the 77 it lacks (Legends: Arceus and Gen 9) are left out and printed |
| `scripts/gen-machine-learnsets.mjs [decomps]` | `src/learnsets/machines/gen{1–9}.js` | Whole files: pokered and pokecrystal `base_stats/*.asm` `tmhm` lists, pokefirered `tmhm_learnsets.h`, each machine constant read as its move (`TM06_TOXIC` → `MOVE_TOXIC`); Gen 4–9 as the level-up learnsets |
| `scripts/gen-tutor-learnsets.mjs [decomps]` | `src/learnsets/tutors/gen{2–8}.js` | Whole files: pokecrystal `base_stats/*.asm` (the three `add_mt` moves), pokefirered `tutor_learnsets.h`; Gen 4–8 as the level-up learnsets. Gen 1 and Scarlet / Violet have none |
| `scripts/gen-egg-moves.mjs` | `src/learnsets/eggMoves/gen{2–9}.js` | Whole files: pokecrystal `egg_moves.asm`, pokefirered `egg_moves.h`; Gen 4–9 as the level-up learnsets |
| `scripts/gen-type-matchups.mjs [decomps]` | `src/types/gen_{1,2,3}.js` | The `// <generated>` … `// </generated>` block (`MATCHUPS`, `FORESIGHT_INDEX`); `gen_3.js` whole |
| `scripts/gen-held-items.mjs [decomps]` | `src/items/held/gen_{2,3}.js` | Whole files: every item with a hold effect (see "Held items") |
| `scripts/gen-wild-held-items.mjs [decomps]` | `src/items/wild/{gen2,gen3,fireRed,later}.js` | Whole files: species → `[common, rare]`, from pokecrystal, pokeemerald, pokefirered and pokeemerald-expansion |
| `scripts/gen-item-catalog.mjs [decomps]` | `src/items/catalog/gen_3.js` | Whole file: every pokeemerald item's name, price, pocket and description; TM / HM move names from pokeemerald-expansion ([items.md](items.md)) |
| `scripts/gen-ability-descriptions.mjs [decomps]` | `src/abilities/abilityDescriptions.js` | Whole file: Gen 3 abilities' summary text from pokeemerald, the rest from pokeemerald-expansion |
| `scripts/gen-dex-entries.mjs [decomps]` | `src/dex/dexEntries.js`, `src/dex/dexHabitats.js` | Whole files: Pokédex category, text and size figures (#1–386 pokefirered, #387–493 pokeplatinum, #494–649 pokebw2) and FireRed's habitats |
| `scripts/gen-species-gen12.mjs [decomps]` | `src/pokedex/{gen_1,rby,gen_2,gsc}.js` | pokered / pokecrystal. `types`, `base_stats` (Gen 1 Special → both special stats), `capture_rate`, `base_exp_yield`, `growth`; Gen 2 also `gender`, `base_egg_steps`, `egg_groups`, `happiness` (always 70). Nidoran♀/♂ get a one-gender list |
| `scripts/gen-species-gen3.mjs [decomps]` | `src/pokedex/{gen_3,rse,frlg}.js` | pokeemerald / pokefirered. `types`, `base_stats` (not for alternate forms), `gender`, `abilities`, `base_exp_yield`, `growth`, `capture_rate`, `effort_yield`, `happiness`, `base_egg_steps`, `egg_groups`, `color`, `height`, `weight` |
| `scripts/gen-species-gen4.mjs [decomps]` | `src/pokedex/{dp,plat,hgss,gen_4}.js` | pokeplatinum (dp, plat) / pokeheartgold (hgss, gen_4); size from HGSS `zukan_data.json`. Every species field above + `color`, gen_4 from HGSS; adds missing species. Warns if the two decomps disagree |
| `scripts/gen-species-gen5.mjs [decomps]` | `src/pokedex/{bw,b2w2,gen_5}.js` | pokebw2 `res/pokemon/<species>/data.json` + `form_<n>.json`; bw applies `black_white.json`'s Black / White differences. Regional: every species field + `color`, `height`, `weight`; the species comes from the entry key, so a wrong `nat_dex_id` is corrected. gen_5: the same fields from B2W2 except types / stats, which stay gen-species-national's (it reports any disagreement). Hidden abilities are listed after the regular ones as `{ hidden: true }` |
| `scripts/gen-species-gen67.mjs [decomps] [--check]` | `src/pokedex/{xy,oras,sm,usum,lgpe,gen_6,gen_7}.js` | pokeemerald-expansion through `scripts/lib/expansion.mjs` (`cpp` with every `P_UPDATED_*` = 6 or 7). Regional: every species field + `color`, `height`, `weight`, forms and Megas included; a wrong `nat_dex_id` is corrected. gen_6 / gen_7 (following ORAS / USUM): the same fields except types / stats, which stay gen-species-national's. `--check` compares its Gen 4 / 5 output with gen_4 / gen_5 |
| `scripts/gen-species-gen89.mjs [decomps]` | `src/pokedex/gen_{8,9}.js` | pokeemerald-expansion through `scripts/lib/expansion.mjs`: `abilities` of every species' default form, hidden one included, with each generation's own (Piplup: Defiant, then Competitive). Run gen-species-champions afterwards |
| `scripts/gen-species-champions.mjs [showdown] [--mod=champions] [--check]` | `src/pokedex/champions.js` | Pokémon Champions has no decomp: Pokémon Showdown's `data/mods/<mod>/formats-data.ts` gives the roster (entries without `isNonstandard`, plus formes with data of their own that inherit their species' legality, i.e. Meowstic-F; `champions` = current regulation, `championsregmb` = Regulation M-B) and `data/pokedex.ts` the species data. National order, `id` = position (the game has no dex numbers). Base species keep gen_9's values and add Showdown's `gender`, `abilities`, `egg_groups`, `color` (and size where gen_9 has none); Megas, regional forms and formes take Showdown's types / stats / abilities / size. `--check` lists where gen_9 and Showdown disagree on a base species |
| `scripts/gen-species-formes.mjs` | `src/dex/formes.js` | Pokémon Showdown. The Pokédex's formes with their types, stats, abilities and size by generation (docs/Dex.md#formes). |
| `scripts/gen-species-national.mjs [decomps] [--check]` | `src/pokedex/gen_{5..9}.js` | pokeemerald-expansion, run through `cpp` once per generation with `P_UPDATED_TYPES` / `P_UPDATED_STATS` = that gen, so each file has its own generation's values (no Fairy before gen_6, stat buffs from the gen that made them). Every species up to #649 / 721 / 809 / 905 / 1025: `types`, `base_stats` of the default form; adds missing species. `--check` compares the Gen 2–4 output with gen_{2,3,4}.js instead (they match) |

All species generators load and re-emit the dex files through `scripts/lib/dexFile.mjs` (constants kept symbolic, one output format, shared gender / stats / EV / egg-group builders). Each writes the national file first, then the game files: a game file (`GAME_DEX`) stores per entry only the regional `id`, `nat_dex_id`, `form` and the fields that differ from its generation's national entry (`thinGameEntry`), and `pokedex/gameDexes.js` merges them back at runtime (`src/pokedex/README.md`). Entries keep their non-generated fields (`id`, `form`, `displayName` …). `gameDexes.test.js` checks that no game file stores a value equal to the national one. `src/pokedex/dexData.test.js` checks every Gen 1–7 regional entry is filled in, every national file holds exactly species 1 … N, gen_3 … gen_7 carry the full battle fields, and gen_8 / gen_9 abilities. `gen-species-national.mjs`, `gen-species-gen67.mjs` and `gen-species-gen89.mjs` need a C preprocessor (`cpp`).

### Moves: latest generation as base

Each `moves/moveTable.js` row holds the latest-generation values. `moves/genOverrides.js` holds only what differs in a generation:

```js
// moveTable.js (base)
{ id: 44, name: 'bite', ..., flags: ['CONTACT', 'PROTECT', 'MIRROR_MOVE', 'BITE'], effect: 'FLINCH_HIT', effectChance: 30, ... },
// genOverrides.js
1: { 44: { type: 'NORMAL', effectChance: 10, effectThreshold: 26 }, // bite
2: { 44: { effectThreshold: 76 }, // bite
```

`effect` uses the pokeemerald effect names; Gen 1/2 decomp effects are mapped onto them, so a Gen 1/2 effect override means different behaviour. Only the Z-Moves and Max Moves have `effect: null`. The Gen 4–8 overrides are hand-maintained; `decompMoves.test.js` checks Gens 4 and 5 against pokeplatinum and pokebw2.

## Legacy (removed 2026-12-03)

The battle API from before the battle engine was removed after battle M12 (character wiring), since nothing used it any more:

- `CalcDamage.calculate` / `calcDamageRange` / `calcCritChance` (the BattlePokemon adapter onto `calcMoveDamage`). The rest of `CalcDamage` (its statics) went on 2026-12-07; use `calcMoveDamage`.
- `MOVE_EFFECTS` (`moves/effects/`), `MOVE_OVERRIDES` (`moves/overrides/`), and `Move.onEffect` / `onAttack`. Move behaviour lives in the MoveDef attrs (`getMoveDef`, `moves/attrs/`).
- `calcEscape`, `calcAccuracy` and `comparePriority`. Use `mechanics/` instead: `rollEscape` (escape.js), `getHitChance` (accuracy.js) and `orderActions` (turnOrder.js). `calcEffectiveSpeed` went on 2026-12-07 (`getEffectiveSpeed` in turnOrder.js).

## Unused code removed (2026-12-07)

Anything battle and character no longer import was deleted (checked against every import and re-export of the package root in both, the deep imports battle's genDocs makes, and the `dist/` files worldeditor's `build-base-data.cjs` reads):

- **Files:** `pokemon/basePokemon.js` (the `BasePokemon` class; `storedStats` replaces it), `pokemon/utilities/{calcLevel,calcSpeed,calcEncounter}.js`, `forms.js`, `utilities/{index,percentChance,round,random,range,showdown}.js`, `learnsets/{rby,gsc}.js`, `moves/{movedex,types,multiTurn,multiHit,priority,statStages}.js`, `moves/use-enums.mjs`, `items/held/HeldItem.js` (with the descriptive `HELD_ITEMS` records; the battle table is `getHeldItem`), `items/{ShoalSalt,ShoalShell}.js` (now Hoenn world items, character `worlds/hoenn/items/`), `pokedex/index.js`.
- **Exports:** `CalcDamage`, `calcStats`, `calcExpGain`, `storedMaxHp` / `storedCurrentHp`, `dexOf`, `getTypesByGen`, `getMovesByGen`, `MOVE_CATEGORIES` on `Moves`, `GENERATIONS`, `TERRAIN`, `FIELD_CONDITION`, `BATTLE_FORMAT`, `BATTLER_INDEX`, `COMMAND`, `HIT_RESULT`, `BATTLE_OUTCOME`, `DAMAGE_CAUSE`, `SINGLE_CHOICE_TARGETS` / `SPREAD_TARGETS` / `FIELD_TARGETS`, `MAPPED_EFFECTS`, `HOLD_EFFECTS_WITH_ATTRS`, `genDifferenceFor`, `BADGE_STATS`, `ITEM_IDS`'s default export. (`calcStats` and `FIELD_CONDITION` have since come back, rewritten: `pokemon/calcStats.js`, `fieldConditions.js`.)
- **Package root:** trimmed to what the consumers import (`src/index.exports.test.js`). `FakeBattleContext` / `FakeRng` and the move-attr internals are no longer root exports.
- Kept though unused outside data: `calcTypeEffectiveness` and `battleItemIds` (they drive the type-chart and pokeemerald parity tests), `mechanics/context.js` (typedefs), the `GEN_4`…`GEN_9` configs, and the `PPUp` / `PPMax` items.

## Fixes made in M1

A record: most of the code named here and in the next section (`CalcDamage`, `calcEscape`, `calcAccuracy`,
`BasePokemon`, the legacy ability registry, the move effects) has since been removed or replaced (see Legacy and
Unused code removed above).

- Contact abilities (Static, Flame Body, Poison Point, Rough Skin, Cute Charm, Effect Spore) compared `category` against `'physical'`, but categories are uppercase, so they never fired. They now use the `CONTACT` flag.
- `CalcDamage.calcBurnPower`: the Guts check is now case-insensitive. Ability names are title case (`'Guts'`).
- Removed debug `console.log` calls from `CalcDamage` and `calcEscape`.
- `normalizeKey` strips apostrophes, so `Farfetch'd` becomes `FARFETCHD`.

## Fixes from the coverage pass

Found while raising test coverage; each has a regression test.

- **Abilities** (legacy registry, replaced in M5 by `abilityDefs.js`): name constants moved to `abilities/names.js` (no imports), re-exported from `abilities/index.js`; attrs and the registry import `names.js`, so loading an attr module first no longer hits a circular import. `ContactStatusAbAttr` matches status kinds via `hasStatus` (so `STATUS.SLEEP` gets a 1–7 turn counter and `STATUS.BURN` sets `modifiers.burn`) and logs the inflicted status. Ability weather (`PostSummonWeatherAbAttr`) lasts `Infinity` turns in Gens 3–5 and 5 turns from Gen 6. Drizzle / Drought / Sand Stream need Gen 3, Snow Warning Gen 4.
- **Move effects:** `encore`, `stockpile` and `ingrain` create `volatileStatus` when missing (Stockpile's 3-use cap now holds). `applyStatus` makes Ice types immune to freeze. `selfDestructAttack` halves Defense only in Gens 1–4. Belly Drum fails at +6 Attack and uses `halfHp = max(1, maxHP/2)` (pokeemerald `Cmd_maxattackhalvehp`; the Gen 2 low-HP glitch is not modelled).
- **Items:** status-cure items accept STATUS constants, legacy strings and the counter object (`items/itemStatus.js`), and keep the counter shape when curing. `BallItem` delegates to `mechanics/catch.js` `rollCatch` (generation and rng from the action). Potion reports fainted / full HP; Max Ether reports `restoredPp`.
- **Pokémon utils:** `buildMon` rolls gender from the dex data (fixed GENDERS value, or `{name, ratio}` list; random M/F when empty), after the other rolls so the earlier rng order is unchanged; `rollGender` is exported. `resolveSpecies` / `buildMon` return a null id / `null` for a numeric id not in the dex. rby.js listed `gender` twice on Nidoran♂/♀, so their fixed gender was lost. `calcAccuracy` and `calcEscape` delegate to `mechanics/accuracy.js` / `escape.js` (`calcEscape` gains `generation` and `rng` params and reads calculated Speed). `ACC_STAGE_MULTIPLIERS` +4…+6 are 233/100, 133/50, 3/1. Gen 1/2 stat-exp bonus caps √statExp at 255. BasePokemon accepts natures in any case. `statValidation(null)` returns false. `getTypesByGen` accepts gen 9, `'gen_3'`/`'3'` and GEN_N objects. `calcTypeEffectiveness` no longer caps a third weakness at 2. `Movedex.getMoveByType` validates against elemental types.

## Decomp checks and generation differences

- `moves/decompMoves.test.js` checks type, power, accuracy, PP and category of every Gen 1–3 move against pokered / pokecrystal / pokeemerald (skipped without `decomps/`). Exceptions are listed with their reason (Curse stays Ghost). It found and fixed: Gen 2 Screech accuracy (85, was null), Gen 2 Conversion 2 accuracy (100), Gen 3 Stockpile PP (10). Gens 4 and 5 are checked against pokeplatinum and pokebw2 the same way, with priority, effect chance, target and flags too.
- `moves/attrs/laterGenAttrs.test.js` checks the move rules that change in Gens 4–8 (turn counts, Protect in a row, Stockpile, crash damage …); battle's `phases/LaterGenRules.test.js` plays some of them.
- `moves/genDifferences.js` (`GEN_DIFFERENCES`) lists every Gen 1–3 move whose behaviour changes between generations; `genDifferences.test.js` enforces it (attr / priority signatures per gen, plus `GEN_BRANCHING` for attrs that branch on the generation internally). battle's `phases/GenDifferences.test.js` has a battle per entry and generation. Its scenarios found Gen 1 Conversion targeting the user; it now targets the foe (`gen_1.js`, and `GEN1_TARGET` in `scripts/gen-moves.mjs`), and pokered runs it without an accuracy roll.

- battle's `phases/EveryMove.test.js` (a battle per Gen 1–3 move) found Bounce without its 30% paralysis; `SEMI_INVULNERABLE` now adds `StatusEffectAttr(PARALYZE)` for move 340 (pokeemerald `BattleScript_SecondTurnSemiInvulnerable` sets `MOVE_EFFECT_PARALYSIS` for Bounce).
