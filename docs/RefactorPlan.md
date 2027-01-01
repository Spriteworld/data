# data/ refactor: findings and phased plan

> **2026-12-07:** the legacy layer this plan refers to (`BasePokemon`, `CalcDamage`, `calcStats`, `multiTurn.js` / `multiHit.js` / `priority.js`, `moves/statStages.js`, `utilities/showdown.js`, `HELD_ITEMS`, `getTypesByGen`, …) has been deleted; see BattleRules.md "Unused code removed". The plan is kept as a record.

## Context
data/ (`@spriteworld/data`) has grown two layers. The legacy layer is class-per-move/item, per-game sheet dumps, and calc functions under `pokemon/utilities`. The new battle layer is `mechanics/`, the generated decomp tables, and the attrs. Both are live, and they overlap. The user asked for the refactor to be identified. This plan ranks the findings and orders the work so each step stays additive and backward-compatible: legacy exports keep working until battle M12.

Constraints (from memory and BattleRules.md):
- JS only.
- Every calc takes `generation`, as a number or a `GEN_N`.
- Additive changes only.
- After each change, data's tests, character's `npm test` and character's `npm run build` must pass.
- Unknown risk: the old `battle/` package also consumes data/, is linked into character, and is off-limits to read. So no legacy export may be removed or renamed.
- Deep-path consumers: `character/scripts/rename-icons.mjs` reads `src/pokedex/gen_{1..9}.js`. Both `build-base-data.cjs` scripts read stale `dist/` (types/definitions, stats, evolution, games, pokedex/gen_1-3, learnsets/frlg, pokemon/evolutions/gen_1-3, items/index).

## Phase 0: housekeeping (do first) — DONE 2026-12-07

> Test scripts and jest.config.js done 2026-12-07 (`npm test` is plain `jest`, `test:watch` keeps the old
> behaviour; node environment, no ts-jest or babel-loader). The deletes were done by the 2026-12-07 unused-code
> cleanup. `dist/` is still stale (consumers read `src/`).
- **Uncommitted work in data/.** About 59 dirty or untracked paths: mechanics/, moves/meta, attrs, scripts/, docs/. ImplementationPlan.md asks for these to be committed first. The user commits; Claude does not.
- **Test scripts:** make `npm test` a plain `jest`, and move the current behaviour to `test:watch`.
- **jest.config.js:** drop the `ts-jest` preset and the TS transform, use `testEnvironment: 'node'`, and fix `transformIgnorePatterns`. Remove `ts-jest` and the unused `babel-loader` from devDeps.
- **Delete:** the orphan `types/matchups/__snapshots__/*.snap`, `pokemon/utilities/calcEncounter.js` (empty stub), `moves/types.js` (unused) and `moves/use-enums.mjs` (one-off codemod). For each, grep character and battle first.
- **Stale `dist/`:** either rebuild it, or point the two `build-base-data.cjs` scripts at `src/` via babel-register. Recommend rebuilding via a `prepare`/`build` step and noting it in the README.

## Phase 1: live bugs (small, high value) — DONE 2026-11-30

Status: all five items are fixed, with regression tests in `pokemon/basePokemon.gen.test.js` (deleted with `BasePokemon`) and `moves/attrs/attrs.test.js`.
- **New helper:** `generationForGame(gameId)` in `pokedex/utilities/games.js` (now the single game → generation/dex table, `GAME_INFO`). `BasePokemon` sets `this.generation` from its game.
- **Behaviour change:** `getMaxHp()` used to return about level + 10 because of the bracket bug. It now returns the real HP stat; a Gen 3 level-53 Butterfree goes from 65 to 141.
- **Behaviour change:** a `BasePokemon` built with no `game` defaults to Red, so it now gets Gen 1 stats. Character always passes a game.
- The invalid-nature error is upper-cased in `BasePokemon` validation, so the message stays the same.

1. **`moves/attrs/moveAttrRegistry.js`:** replace the undefined `STATS.SP_ATTACK`/`SP_DEFENSE` (12 uses) with `SPECIAL_ATTACK`/`SPECIAL_DEFENSE`. Fix `attrs.test.js:27`, which repeats the bug.
2. **`pokemon/basePokemon.js`:**
   - Pass the generation into `calcStats` (`:93`), derived from `this.game` via `GAMES` → gen.
   - Make `getMaxHp()` (`:223`) return `this.stats.HP`, keeping the Shedinja special case. It currently has a bracket error.
3. **Numeric generation ignored:** `pokemon/utilities/calcStat.js:72`, `calcAccuracy.js:19`, `calcSpeed.js:26` and `abilities/attrs/PostSummonWeatherAbAttr.js:19` read `generation?.gen ?? 3`, so a plain number falls back to Gen 3. Switch them to `genNumber` from `mechanics/util.js`. Delete the copies in `moves/moveDefs.js:36`, `moves/meta/index.js:19` and `pokedex/battleSpecies.js:38` and import that one instead.
4. **Snow Warning and Dry Skin** are registered as Gen 3 in `abilities/abilityRegistry.js:45,53`. Correct them to Gen 4.
5. **Charge messages disagree:** `moves/multiTurn.js` and `ChargingAttr` differ on Dive and Sky Attack. Pick the decomp text.

## Phase 2: one source per rule (code) — DONE 2026-12-08

> Finished 2026-12-08: `PHYSICAL_TYPES_GEN1_3` is one Set (`mechanics/util.js`; `pokedex/generations.js` re-exports it, and
> moveDefs / reactiveAttrs / decompMoves import it from util). `GEN_N.critStages` and `GEN_1.calcCritChance` (a second
> Gen 1 crit formula on `Math.random`) are removed: crit is `mechanics/crit.js` plus the `critStages` battle feature, and
> the old test's thresholds moved to `mechanics/mechanics.test.js`. The last internal `../index.js` imports
> (`moves/index.js`, `pokemon/utilities/calcStat.js`) now import their siblings directly.
- **Physical/special split by type:** `PHYSICAL_TYPES_GEN1_3` lives in `mechanics/util.js` (`pokedex/generations.js` re-exports it). Whether a damaging move is physical is `mechanics/moveKind.js` `isPhysicalMove(category, type, generation)`, used by the damage calcs, Hustle, Counter / Mirror Coat and the engine's damage records. The per-gen `getCategory` is gone.
- **Crit:** the `GEN_N.critStages` and `gen1CritChance` fields delegate to `mechanics/crit.js`, which also removes `Math.random`. The crit damage multiplier is the `useModernCritMultiplier` battle feature (`critMultiplier(generation)`); `GEN_N` no longer has a `critMultiplier` field.
- **Stat-stage tables:** `moves/statStages.js` re-exports from `mechanics/statStages.js`, and `calcAccuracy` uses the exact ratios. *(calcAccuracy now delegates to `getHitChance`; the +4…+6 legacy multipliers are corrected.)*
- **Type charts:** `GEN_N.typeChart` and `getTypesByGen` stay as legacy shapes but are built from `types/matchups/gen{1,2,3}.js`. Gen 4+ keeps `gen_6.js`, plus Gen 9 coverage. Merge the identical gen2/gen3 matchups into one table with an alias.
- **`battleRulesFor`:** *(Done differently: `pokedex/battleRules.js` is deleted; its rules are battle features, `mechanics/features.js`.)* Return a frozen copy so `GEN_1.quirks` no longer aliases `BATTLE_RULES[1].quirks`. Either make the mechanics branch on `damageFormula`/`critMode`/`statStageTable`, or delete those fields. Recommend making the mechanics read them.
- **Legacy damage/escape/speed:** mark `CalcDamage`, `calcEscape` and `calcEffectiveSpeed` `@deprecated` with a pointer to `mechanics/`, and remove the `console.log`. Remove nothing until M12. *(Done: `CalcDamage.calculate`, `calcEscape`, `calcAccuracy` and `comparePriority` were removed on 2026-12-03; the rest of `CalcDamage` and `calcEffectiveSpeed` on 2026-12-07.)*
- **Catch:** `BallItem.calcCatch` delegates to `mechanics/catch.js`. `getCatchOdds` uses its `generation` argument. *(Done: BallItem uses `rollCatch`.)*
- **Circular imports:** internal modules import siblings directly instead of `../index.js`. Affected: `showdown.js`, `calcStat.js`, `basePokemon.js`, `moves/index.js`, the pokedex files, and the ability attrs. *(Ability attrs done; `abilities/names.js` itself was removed on 2026-12-07.)*

## Phase 3: move, ability and item behaviour (aligns with battle M3–M6) — DONE

> Checked 2026-12-08: attrs change state only through their params (`OhkoAttr` sets `p.fixedDamage`; no `Math.random` in
> attrs), ability status immunity is `StatusImmunityAbAttr` only (`mechanics/status.js` handles type immunity), and the
> hand tables, `HELD_ITEMS` and `calcDamageGen3` were removed (BattleRules.md "Unused code removed").
- **attrs v2 becomes the single behaviour system.** Attrs take `{ctx, user, target, move}` plus the generation through `ctx.generation`, and change state only through ctx. Remove the direct mutation (`OhkoAttr`) and `Math.random`.
- **Wire it up:** `getMoveDef` attaches `attrs` from the registry. *(Done: `getMoveDef` sets `attrs` from `getEffectAttrs`.)*
- **Freeze the legacy systems:** `onEffect` closures, `MOVE_EFFECTS` and `MOVE_OVERRIDES` stay as they are and get marked `@deprecated`. *(Removed on 2026-12-03, after M12.)*
- **Retire the hand tables:** `priority.js`, `multiHit.js` and `multiTurn.js` move behind `moves/meta`. Add a coverage test that every Gen 1–3 move is attr-mapped (M4).
- **Abilities:** one key format (UPPER_SNAKE via `normalizeKey`), with display names as a lookup. Status immunity lives in one place, `StatusImmunityAbAttr`, and `mechanics/status.js` queries it. Gen 3 damage abilities should come from attrs rather than hardcoded checks in `calcDamageGen3` (pokemon/utilities/calcDamage.js) (M5).
- **Items:** generate `HELD_ITEMS` and add `holdEffect` mapping to `DamageSide`. Make held items part of `Items`/`ITEM_IDS` (M6).

## Phase 4: data tables (largest line savings, needs generators) — DONE (items kept as is)

> Status 2026-12-08:
> - National dex: done differently. `gen_1…gen_9` are generated per generation from the decomps
>   (`scripts/gen-species-gen12/gen3/gen4.mjs`, `gen-species-national.mjs`), each with that generation's types and
>   stats, so they are no longer prefixes of gen_9.
> - Learnsets: done. `learnsets/frlg.js` is plain `[level, 'move name']` data (no move-class imports; 429 → 159 lines,
>   deep-equal to the old table). The battle engine's learnsets are the generated `learnsets/levelUp/gen{1,2,3}.js`
>   (move ids).
> - Evolutions: done. The `evolutions` field is gone from rby / gsc / frlg / rse (it was never read: `dex.js` deleted
>   it); `pokemon/evolutions` is the one source, read through `getEvolutions` / the world Dex.
> - Items: kept as is. `itemIds.js` stays a static literal so ids are greppable; `itemIds.test.js` keeps it in step.
> - Moves: done 2026-12-08. The 806 move classes, the cumulative `moves/gen_1..8.js` and `all.js` became
>   `moves/moveTable.js` (one row per move, latest-gen values, `gen` / `removedIn`; 818 lines) plus
>   `moves/genOverrides.js` (gen → move id → differing fields; 644 lines). `moves/moveLists.js` builds the per-gen
>   Move instances (`movesForGen`, `allMoves`) that `getMovesByGameId` / `getAllMoves` / `getMoveDef` read; every
>   list deep-equals the old one. No move needed its own class: the only extras (Focus Punch priority, Switcheroo
>   `implemented: false`) are row fields, and Skull Bash's unused `onCharge` was dropped. `scripts/gen-moves.mjs`
>   writes the two files through `scripts/lib/moveFile.mjs`. Gen 9 moves were added 2027-01-01
>   (893 rows, `returnedIn`; [moves.md](moves.md)).
> - Per-game dexes: done 2026-12-08. Species data is stored once per generation in the national `gen_N.js`
>   (`POKEDEX`). The 16 game files (`rby.js` … `sv.js`) export `GAME_DEX`: one line per entry with the regional `id`,
>   `nat_dex_id`, `form` (when not `''`) and only the fields that differ from the national entry of the game's
>   generation (forms, Megas, B/W's differences, Gen 4 / 6 / 7 games that differ from the gen's last games, …).
>   `pokedex/gameDexes.js` merges them into `GAME_DEXES` (and `NATIONAL_DEXES`), which `utilities/games.js`,
>   `getPokedexByGameId.js` and `battleSpecies.js` read. Game files went from 191k lines to 4.5k; the national files
>   grew from 163k to 186k because they now carry every field the decomps give (the generators fill them first, then
>   diff the game files against them through `scripts/lib/dexFile.mjs`). About 164k lines saved in all.
>   Every merged dex deep-equals the old file except these intended fixes:
>   - Sword / Shield: the file's empty `types` / zero `base_stats` and blank gender / abilities / egg fields were
>     placeholders. Entries now inherit gen_8's real types and stats, and `getBattleSpecies` for Gen 8 gives `null`
>     instead of 0 for catch rate, base EXP and weight (no source yet).
>   - Scarlet / Violet: placeholder gender / abilities / egg groups / EVs dropped. Sixteen hand-typed `base_stats`
>     that disagreed with the expansion now use gen_9's (Spidops …). Base friendship 0 (legendaries, paradox
>     Pokémon) is kept. gen_9 gains SV's catch rate, base EXP, growth, friendship and size, so Champions has them.
>   - xy / swsh Nidoran and swsh Mr. Mime get the national `displayName`.
>   - `battleSpecies.js` no longer falls back to gen_7 for Gen 4 / 5 weights (gen_4 / gen_5 now have them). That
>     fallback also made `getBattleSpecies('Victini', { generation: 4 })` find a species from a later generation; it is
>     now `null`, as Gen 1–3 already were.
>   Left as overrides for now: a few odd `species` names that differ from the national file (swsh `mr mime`,
>   `type`, `nidoran`, `jangmo` / `hakamo` / `kommo`; xy `nidoran`; usum `flabébé`), and forms (Megas, regional
>   forms) repeated in each game file of a generation rather than stored once.
- **National dex:** `pokedex/gen_1..8.js` are exact prefixes of gen_9 (about 69k duplicated lines), and gen_5–8 have empty `types`. Build `gen_N` as `gen_9.slice(0, GENERATION_RANGES[N].end)` plus a small per-gen delta table (Fairy retypes, base stat changes). Keep the file paths, because `rename-icons.mjs` reads them; make them thin modules or generated output.
- **Per-game dexes:** *(Done 2026-12-08, see above.)* 16 files, about 135k lines, with inconsistent shape. Seven have all-empty types, and only rse and frlg have abilities. Target: species data stored once by national id, each game file holding regional ids plus overrides. Make the decomp generators (`scripts/gen-*.mjs`) the canonical source wherever a decomp exists. That retires the `battleSpecies.js` fallback chain for Gen 1–3. Leave `stuff/` (gitignored PHP sheet dumps) out of the pipeline.
- **Moves:** replace the cumulative `moves/gen_1..8.js` (about 4.6k repeated imports) with one move list carrying `introducedIn`/`removedIn` plus per-gen deltas. The 630 parameterless move classes become table rows; keep classes only where behaviour needs them. Add `gen_9`.
- **Learnsets:** store move ids or keys instead of `new LeechSeed().name`.
- **Evolutions:** keep one source, `pokemon/evolutions`, and drop or derive the dex `evolutions` field.
- **Items:** generate `itemIds.js`. Key items can become table rows.
- **Naming:** standardise on `genN` for new files only. Old paths stay or become re-export shims. Field case: camelCase in new modules, with snake_case kept on legacy objects.

## Docs
- This document lives at `data/docs/RefactorPlan.md`.
- Update `BattleRules.md` (single sources, deprecations), `moves.md` (it lists generator scripts that no longer exist at lines 72–80) and README.md (usage, build, scripts).

## Verification (after every phase)
- In data/: `npx jest`, all green. Add regression tests for:
  - Phase 1 fixes: Calm Mind boosts SPECIAL_ATTACK; Gen 1 `BasePokemon` stats match the pokered formula; `getMaxHp() === stats.HP`; `calcStat(...,1)` uses Gen 1.
  - Phase 2: before/after equality snapshots (crit, stage tables, type charts for Gen 1–9).
- Phase 4: a golden test that the generated `gen_N` and game dex outputs deep-equal the current files, except for intended fixes such as filled types. *(Done as one-off golden dumps during each step; the lasting checks are `gameDexes.test.js`, `dexData.test.js` and the generators reproducing the files with no diff.)*
- In character/: `npm test` and `npm run build`. Run `build-base-data.cjs` and diff the generated JSON.
- In battle/: `npm test`.
- `index.exports.test.js` asserts that every root export name battle and character use still exists.
