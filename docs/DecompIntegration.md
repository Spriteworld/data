# Fold the M1 decomp data into the existing data/ files

> **Status (2026-12-07):** done; kept as a record. The parallel tables (`moves/meta/`, `types/matchups/`,
> `pokedex/battle/`) and `abilities/attrs/isContactMove.js` are gone, and the generators are now
> `scripts/gen-moves.mjs`, `gen-type-matchups.mjs` and `gen-species-*.mjs`. `BasePokemon` was removed on 2026-12-07.
> The world editor is the sibling project `worldeditor/`; `dist/` is stale (data is consumed from `src/`).

## Context
M1 ran three generators over the decomps (`data/scripts/gen-*.mjs`). Each one wrote a parallel table instead of filling the files data/ already has:
- `src/moves/meta/gen{1,2,3}.js` — move target, flags, priority, crit, effect and chance, keyed by id. `getMoveMeta` and `getMoveDef` merge these onto the Move instances at runtime.
- `src/types/matchups/gen{1,2,3}.js` — ordered type-matchup rows. They sit next to the hand-written `types/gen_1.js` and `gen_2.js` IMMUNITY/RESIST maps.
- `src/pokedex/battle/gen3.js` — Gen 3 species battle data. It sits next to `pokedex/gen_3.js`, `rse.js` and `frlg.js`, and `battleSpecies.js` merges them through a fallback chain.

**Goal:** the decomp data lives in the existing files, the parallel tables and their lookup layers are deleted, and the generators write into the existing files.

**User decisions:**
- Backward compatibility doesn't matter; only character/ must keep working.
- Moves: the latest generation is the base, held in the move classes. Per-gen differences go into the `moves/gen_N.js` lists. (Since replaced by the move table: see the note under Step 1.)
- Species: fill `gen_3.js`, `rse.js` and `frlg.js`.
- Do not commit. Write the plan to project docs.

## Step 0: docs
Copy this plan to `data/docs/DecompIntegration.md`.

## Step 1: moves (latest gen as base, differences in gen lists)

> **Superseded 2026-12-08 (RefactorPlan Phase 4):** the move classes and `moves/gen_N.js` lists described below
> were replaced by one table, `moves/moveTable.js` (a row per move, latest-gen values), plus
> `moves/genOverrides.js` (per-gen differences); `scripts/gen-moves.mjs` now writes those two files. The model
> (latest gen as base, only differences per gen) is unchanged. See `docs/moves.md`.

**1a. Every move class accepts overrides for any field (codemod).**
- `scripts/codemod-move-overrides.mjs` (one-off, deleted afterwards) rewrites each `moves/moves/*.js` (806 files) to this shape:
  `constructor(overrides = {}) { super({ ...<defaults>, ...overrides }); <existing onEffect etc.> }`
- The existing destructured defaults (`{ type = FIGHTING } = {}`) become entries in the defaults list.
- `Move.js` gains the fields `target`, `flags`, `critStage`, `effect`, `effectChance` and `effectThreshold`, with JSDoc. `priority` already exists.

**1b. Base values (latest gen) go into the classes.**
- The source for the latest gen is PokeRogue (`/srv/www/linky/pokerogue.dev.xlink.cybershade.org/src/data/moves/move.ts`), which is Gen 9 data. A parser reads each `new AttackMove|StatusMove|SelfStatusMove(MoveId.X, type, cat, power, acc, pp, chance, priority, gen)` plus its chained calls:
  - `.target(MoveTarget.X)` → `target` (mapped to MOVE_TARGET keys)
  - `.attr(HighCritAttr)` → `critStage: 1`
  - `.makesContact(false)`, `.soundBased()`, `.punchingMove()`, `.bitingMove()`, `.ignoresProtect()` and similar → `flags`. Contact is the default for physical moves. `PROTECT` is the inverse of `ignoresProtect`.
  - `chance` → `effectChance`
- PokeRogue has no MIRROR_MOVE, SNATCH, MAGIC_COAT or KINGS_ROCK flags. Those base flags come from pokeemerald (the latest decomp that has them). They stay in modern games, so they aren't per-gen differences.
- **`effect`:** use the pokeemerald effect vocabulary as the shared name set (`FLINCH_HIT`, `BURN_HIT` …).
  - The base gets the Gen 3 effect.
  - Gen 1 pokered names are mapped onto that vocabulary by a table in the generator. Only a genuinely different behaviour shows up as a Gen 1 override.
  - Moves added after Gen 3 get `effect: null` until a later decomp source is added.
- The power, type, PP and accuracy already in the classes are the modern values. The gen_8 list carries 0 overrides, which confirms it. Keep them.

**1c. Per-gen differences go into `moves/gen_N.js`.**
- The generator reads the Gen 1, 2 and 3 meta from the decomps, as today. For each move it diffs the gen's value against the class base and writes only the differing keys into that gen's `new X({...})` call. Existing type/category/power overrides are kept and merged.
- Example: Gen 1 Bite becomes `new Bite({ type: NORMAL, effectChance: 10, effectThreshold: 26, flags: ['CONTACT','PROTECT'] })`, and Gen 2 becomes `new Bite({ effectThreshold: 76 })`.
- Gen 4–8 have no decomp meta, so they inherit the base. (`pokeplatinum` and `pokeheartgold` are in `decomps/` and could add Gen 4 later. Out of scope.)
- The generator edits the gen lists by rewriting each list's `export const MOVES = [...]` block. The import blocks are left alone.

**1d. Delete the lookup layer.**
- Delete `moves/meta/` and `getMoveMeta`.
- `moves/moveDefs.js` `getMoveDef` reads `target`, `flags`, `priority`, `critStage`, `effect`, `effectChance` and `effectThreshold` straight off the Move instance. The Gen ≤3 category-by-type rule stays there.
- Update `abilities/attrs/isContactMove.js` to use `getMoveDef(...).flags`.
- Drop the meta exports in `moves/index.js` and `src/index.js`.
- Update `index.exports.test.js`.

**1e. Rename the generator.** `scripts/gen-move-meta.mjs` becomes `scripts/gen-moves.mjs`. It runs 1b and 1c and is idempotent: a second run gives no diff.

## Step 2: type matchups into `types/gen_N.js`
- `types/gen_1.js` and `types/gen_2.js` gain the generated, ordered `MATCHUPS` array and `FORESIGHT_INDEX`.
- `IMMUNITY`, `RESIST` and the other maps are derived from `MATCHUPS` at module load, instead of being hand-written, so the legacy shape that `GEN_N.typeChart` and `calcDamage` use comes from the same rows.
- **New `types/gen_3.js`:**
  - It re-exports gen_2's rows. The generator asserts that the pokecrystal and pokeemerald rows are identical; if they differ, it writes gen_3 in full.
  - `GEN_3`–`GEN_5` in `pokedex/generations.js` use it.
  - Uncomment it in `types/index.js`.
- `gen_6.js` stays hand-written (no decomp).
- Delete `types/matchups/`, including the orphan snapshot.
- `mechanics/typeMultipliers.js` reads `GEN_N.typeChart.MATCHUPS`.
- `scripts/gen-type-matchups.mjs` writes into `types/gen_{1,2,3}.js`, rewriting only the generated block between `// <generated>` and `// </generated>` markers.
- The hand-written `types/gen_{1,2}.test.js` tables (thousands of lines) are replaced by a small test that checks the derived maps against `MATCHUPS`. `matchups.test.js` moves to `types/index.test.js`.

## Step 3: Gen 3 species into `gen_3.js`, `rse.js` and `frlg.js`
- `scripts/gen-species-battle.mjs` becomes `scripts/gen-species-gen3.mjs`.
  - It loads each existing file with `@babel/core` `transformSync` and evaluates it, so it can keep the non-decomp fields (`id`, `form`, `color`, `height`, `weight`, `happiness`, `egg_groups`, `displayName`).
  - It overwrites the battle fields from the decomps, then re-emits the whole file in one consistent format: 2-space indent, unquoted keys, LF line endings, constants via `TYPES.X`/`STATS.X`/`GROWTH.X`/`GENDERS.X`.
- **Source per file:** pokeemerald for `gen_3.js` and `rse.js`, pokefirered (`decomps/pokefirered`) for `frlg.js`. Same parser, since species_info.h has the same layout.
- **Fields written, keeping character's existing dex shape:**
  - `types`, `base_stats` (`{[STATS.X]: n}`)
  - `abilities: [{hidden:false, name:'OVERGROW'}]` — the shape `character/src/store/modules/party.js:100` reads
  - `capture_rate`, `base_exp_yield`, `growth`
  - `gender: [{name, ratio}]` (genderless = `[]`)
  - `effort_yield: {[STATS.X]: n}`
- `gen_3.js` entries gain these fields. The national files for other gens are left alone.
- Delete `pokedex/battle/`. `battleSpecies.js` drops `GEN3_SPECIES_BATTLE` and the fallback chain becomes Gen 3: `[RSE, FRLG, GEN3]`, each now complete. It normalises snake_case to the `BattleSpecies` camelCase view.
- The character world editor's `build-base-data.cjs` reads `dist/pokedex/gen_3.js`. Rebuild `dist/` (`npm run build`) so it sees the new fields.

## Step 4: docs and cleanup
- **`docs/BattleRules.md`:**
  - Module table: remove `moves/meta/`, `types/matchups/` and `pokedex/battle/`.
  - Describe the base + gen-override model for moves and the generated blocks in the type files.
  - List each generator and the files it writes.
- **`docs/moves.md`:** document the new Move fields and the override rule. Remove the stale script list (lines 72–80).
- Note in the generator headers that the target files hold generated content, and say which parts.

## Files
- **Generators:** `data/scripts/gen-moves.mjs` (renamed), `gen-type-matchups.mjs`, `gen-species-gen3.mjs` (renamed), plus the one-off codemod.
- **Moves:** `data/src/moves/Move.js`, `moves/moves/*.js` (codemod), `moves/gen_{1,2,3}.js`, `moves/moveDefs.js`, `moves/index.js`, `abilities/attrs/isContactMove.js`
- **Types:** `data/src/types/gen_{1,2,3}.js`, `types/index.js`, `pokedex/generations.js`, `mechanics/typeMultipliers.js`
- **Species:** `data/src/pokedex/{gen_3,rse,frlg}.js`, `pokedex/battleSpecies.js`
- **Exports:** `data/src/index.js`, `index.exports.test.js`
- **Delete:** `moves/meta/`, `types/matchups/`, `pokedex/battle/`

## Verification
- **Before starting**, snapshot the current outputs to the scratchpad: `getAllMoveDefs(g)` for g = 1–8, `getTypeMultipliers` for every attacker × defender pair (single and dual types) in Gen 1–3, and `getBattleSpecies` for ids 1–386 in Gen 1–3.
- **After each step**, a scratch script deep-compares the new outputs with the snapshot. The only allowed differences are the intended ones, listed in the summary:
  - Gen 4–8 moves now take modern meta instead of Gen 3 meta.
  - Gen 3 rse/frlg fields are corrected.
- **data/:**
  - `npx jest --watchAll=false` passes.
  - Each generator re-runs with no diff (idempotent).
  - Test: Gen 1 Bite has a 10% chance and Gen 2 has threshold 76.
  - Test: every gen_3 dex entry has abilities and a capture_rate.
- **character/:** `npm test` and `npm run build`. Run `worldeditor/scripts/build-base-data.cjs` and diff its JSON output against the pre-change output.
- **Git:** nothing is committed.

## Outcome (2026-11-29)

Done; nothing committed. Deviations from the plan above:

- **Gen 1/2 targets and flags:** the decomps have none, so Gen 1/2 diff the Gen 3 target and their CONTACT/PROTECT (+ SOUND in Gen 2) flags, as the old meta tables did. Other base flags (MIRROR_MOVE, PUNCH, WIND …) pass through unchanged.
- **Dex shapes kept:** `gender` uses the existing `[{name, ratio}]` shape with `GENDERLESS`/single-gender entries at ratio 100 (not `[]`); `effort_yield` keeps `[{type: [STATS.X], value}]`. `buildMon` / `BasePokemon` read these (`BasePokemon` has since been removed).
- **Alternate forms** (Castform weather, Deoxys forms in rse.js) keep their own `types` and `base_stats`; species_info.h only holds the base form.
- **GSC stays last in the Gen 3 species chain**, only to supply Johto weights (Low Kick).
- **`types/gen_{1,2}.test.js` kept:** the hand-written effectiveness tables now independently check the derived maps; the matchup test moved into `types/index.test.js`.
- Move and dex files were converted from CRLF to LF where mixed.

Intended behaviour changes (snapshot-compared):

- Gen 4–8 moves get modern target / flags / priority / crit / chance instead of Gen 3 meta.
- Gen 1/2 effect names now use the pokeemerald vocabulary (`NO_ADDITIONAL_EFFECT` → `HIT`). `effectThreshold` is omitted instead of 0 when there is no chance.
- 32 gen-list accuracy/power overrides that classes used to drop now apply (e.g. Gen 3 Whirlwind accuracy 100, Beat Up power 10).
- Gen 3 species: 16 wrong types fixed (Weedle line, Geodude line, Sableye …), Hoenn catch rates / base EXP / abilities corrected, EV yields filled, 87/12 gender ratios now 87.5/12.5, Deoxys in gen_3.js uses Normal-form stats.
- `getBattleSpecies().evYield` is always `{hp, attack, …}`; `genderRatio` is set whenever the dex has gender data (Gen 2+).

## Follow-up: Gen 1, 2 and 4 species

The dex audit found the Gen 1, 2 and 4 files hand-filled with later-generation or wrong values, and 94 blank Hoenn entries in rse.js. They are now generated the same way as Gen 3 (see the generator table in BattleRules.md):

- `scripts/lib/dexFile.mjs`: the shared load / re-emit and field builders, pulled out of the Gen 3 generator.
- `scripts/gen-species-gen12.mjs`: pokered → rby.js, gen_1.js; pokecrystal → gsc.js, gen_2.js.
- `scripts/gen-species-gen3.mjs`: now also writes happiness, egg steps, egg groups, colour and size into rse.js / frlg.js (filling the 94 blank Hoenn entries).
- `scripts/gen-species-gen4.mjs`: pokeplatinum → dp.js, plat.js; pokeheartgold → hgss.js, gen_4.js.
- `scripts/gen-species-national.mjs`: pokeemerald-expansion → gen_5.js … gen_9.js, evaluated per generation through the expansion's `P_UPDATED_TYPES` / `P_UPDATED_STATS` config. Validated by `--check`: its Gen 2–4 output equals the decomp-generated gen_2 … gen_4 for all 493 species.

Corrections this made (all checked against the decomps):

- rby / gen_1: modern base EXP (148 species) and modern split Special (111) replaced by the Gen 1 values; Weedle line, Geodude line, Beedrill types; Raticate catch rate 90.
- gsc / gen_2: 87.5/12.5 gender ratios; happiness 70 for every species (Gen 2 has no per-species value); Nidorina/Nidoqueen undiscovered; Gyarados, Octillery, Delibird egg groups; Sudowoodo growth (`MEDIUIM_FAST` typo); Togetic types; Gen 2 catch rates (Magikarp, Seaking, Slowbro, Mew).
- rse / frlg: 94 blank entries filled; Ludicolo height, Charmander weight, Treecko line happiness, Poochyena egg group, egg groups as in frlg.
- dp / plat / hgss / gen_4: Fairy removed (12 species); Burmy/Wormadam/Rotom forms filled; base Deoxys, Wormadam and Rotom given their default forme (they had Speed / Trash / appliance data); 20 type fixes; Heatran … Arceus added to gen_4.
- gen_5 … gen_9:
  - Missing species added: Darumaka (all), Diancie / Hoopa / Volcanion (gen_6+), Meltan / Melmetal (gen_7+), the seven Legends: Arceus species (gen_8+).
  - Blank entries filled: empty `types` on 155 / 224 / 310 / 399 species (gen_5 … gen_8) and all-zero stats on the 89 Galar species (gen_8, gen_9).
  - gen_6+ had pre-Gen 6 data: Fairy retypes (Clefairy, Marill, Gardevoir, Togekiss …) and the Gen 6 / Gen 7 stat buffs now apply from the generation that made them; gen_5 had the Gen 6 buffs (Stoutland, Woobat …) too early.
  - Base entries that held an alternate form: Darmanitan (Zen), Meloetta (Pirouette), Kyurem, Wishiwashi (School), Minior (Core), Necrozma (Ultra), Lycanroc, Pumpkaboo / Gourgeist (now Average size).
  - Later changes added: Aegislash Gen 8 nerf, Cresselia Gen 9 change; ~15 Paldea species had wrong stats; Grapploct was Fighting/Water.
  - Earlier: the Gen 1–4 type and forme fixes, Chatot Normal/Flying, Happiny Normal, Mime Jr. Psychic in gen_5; Nidoran gender (also in lgpe.js) as a list, not a bare `GENDERS.X`.

Not errors, kept: empty `egg_groups` means Undiscovered; happiness 0 on some legendaries (Gen 3+); rby has no gender, abilities, egg groups or EVs (except Nidoran); form entries take their own sequential regional `id`.

## Follow-up: Gen 4 and 5 battle fields

- `scripts/gen-species-gen4.mjs`: gen_4.js now gets every battle field (`gender`, `abilities`, `base_exp_yield`, `growth`, `capture_rate`, `effort_yield`) from pokeheartgold, like gen_3.js.
- `scripts/gen-species-gen5.mjs` (new): pokebw2 → bw.js (with `black_white.json`'s differences), b2w2.js, and the battle fields of gen_5.js. pokebw2 agrees with the expansion's Gen 5 types and stats for all 649 species.
- `scripts/lib/dexFile.mjs`: `BATTLE_FIELDS` / `pick` shared by both.
- Gen 5 abilities include the hidden (Dream World) ability as `{ hidden: true }`. Code that rolls an ability from the list (character `party/ADD_POKEMON`) should skip hidden ones if it reads a Gen 5 dex.

Corrections this made:

- bw / b2w2: every entry was a skeleton (empty types, gender, abilities; zero catch rate, EXP, happiness, size). Darmanitan had Darumaka's #554 (now #555). bw had the Gen 6 / 7 stat buffs too early (Stoutland, Unfezant, Gigalith, Woobat, Seismitoad, Leavanny, Scolipede, Krookodile, Crustle, Beartic, Cryogonal); both files had the Incarnate stats copied onto the three Therian formes.

## Follow-up: Gen 6 and 7

There is no decomp of the 3DS / Switch games. pokeemerald-expansion keeps every species' Gen 6 and Gen 7 values behind its `P_UPDATED_*` macros, so it is the source.

- `scripts/lib/expansion.mjs` (new): runs `species_info.h` through `cpp` with every `P_UPDATED_*` set to one generation and parses each `[SPECIES_X]` record (forms, Megas and regional forms included).
- `scripts/gen-species-gen67.mjs` (new): fills xy.js and oras.js (Gen 6), sm.js, usum.js and lgpe.js (Gen 7), plus the battle fields, height and weight of gen_6.js / gen_7.js. gen_6 follows ORAS and gen_7 follows USUM, as gen_4 follows HGSS. A dex key maps to an expansion species by its own name (`VENUSAUR_MEGA`, `RATTATA_ALOLA`), then `ALIASES` (Let's Go partners, Zygarde 10%, Minior Core), then the species' default form. A wrong `nat_dex_id` is corrected.
- Catch rates the expansion has no macro for are listed in `CATCH_RATES` (Basculin 25 until Gen 8). Its X / Y overrides for Kyogre … Zekrom don't take effect at the moment, because none of them is in the Kalos dex.
- `--check` runs the same parser for Gen 4 / 5 against the decomp-built gen_4 / gen_5. The only differences are the catch rates `CATCH_RATES` doesn't cover before Gen 6 (Kyogre, Groudon, Dialga, Palkia, Reshiram, Zekrom), Feebas / Milotic's Gen 6 abilities and Skarmory's Gen 4 base EXP.
- Lookups: `getBattleSpecies` used to search, for Gen 4+, only the species that generation introduced, so `getBattleSpecies('Pikachu', { generation: 6 })` was `null`. Every generation now has a `SOURCES` list: the national file first, then the regional files. Gen 4 / 5 take weight from gen_7 for species outside their regional dexes. `getPokedexByGeneration` fills species its main dex lacks (Diancie … Volcanion, the Ultra Beasts, Meltan, Arceus's Gen 4 evolutions …) from the generation's other dexes and then its national file.

Still open at the time: swsh / sv were skeletons, and gen_8 / gen_9 held only types and base stats (see the next section).

## Follow-up: species stored once (2026-12-08)

The game files no longer repeat their generation's species data. Each generator fills the national file with every field
its decomp gives, then writes the game files with only the regional `id`, `nat_dex_id`, `form` and the fields that differ
(`scripts/lib/dexFile.mjs` `writeDex` / `thinGameEntry`). `src/pokedex/gameDexes.js` merges them back into `GAME_DEXES`.
Details and the behaviour changes are in RefactorPlan.md (Phase 4) and `src/pokedex/README.md`.

- gen_1 / gen_2 now carry catch rate, base EXP and growth (and Gen 2 gender, egg fields and friendship); gen_3 … gen_7 carry
  every field, so `battleSpecies.js` no longer takes Gen 4 / 5 weights from gen_7.
- swsh's placeholder types / stats are gone: its entries inherit gen_8. sv's placeholders are gone and gen_9 gains SV's
  catch rate, base EXP, growth, friendship and size.

Still open: gen_8 has only types, base stats and abilities, and swsh / sv have no forms.

2026-12-30: `scripts/gen-species-gen89.mjs` gives every gen_8 / gen_9 species its abilities, hidden one included. They
equal Showdown's, but for three species whose extra abilities belong to special forms (Greninja's Battle Bond, Zygarde's
Power Construct, Rockruff's Own Tempo). gen_8 also keeps its own abilities for the species Gen 9 changed: Shiftry, Gallade
and the Piplup line.


## Follow-up: Pokémon Champions dex (2026-12-08)

`POKEMON_CHAMPIONS` used to resolve to the whole gen_9 national dex. It now has its own game file,
`src/pokedex/champions.js` (`GAME_DEXES.champions`, `GAME_INFO` generation 9), generated by
`scripts/gen-species-champions.mjs` from Pokémon Showdown, since the game has no decomp:

- Roster: `data/mods/champions/formats-data.ts`, every entry without `isNonstandard`. A forme with no entry of
  its own takes its species' legality; those with their own types, stats or abilities are added after their
  species (only Meowstic-F; cosmetic, battle-only and same-data formes are not). That gives 382 entries,
  253 base entries and 129 forms: the Megas, including the new Champions Megas (Raichu X / Y, Garchomp Z, Clefable,
  Meowstic, Tatsugiri …), plus regional forms and formes. Showdown's "Future" Megas (Darkrai, Zygarde, Magearna,
  Zeraora) are left out because they aren't usable yet. `--mod=championsregmb` builds Regulation M-B (315 entries)
  instead. To follow a new regulation, update the Showdown files and run the script again.
- Species data: `data/pokedex.ts`. The champions mod changes no species. Base species keep gen_9's values and add
  Showdown's abilities (hidden ones flagged), gender, egg groups and colour, which gen_9 doesn't have. Forms take
  Showdown's types, stats, abilities and size. Base EXP, growth, catch rate and friendship come from the species.
- Numbering: the game has none, so `id` is the position in national order, with each form after its species.
- `--check` compared gen_9 with Showdown for every base species. Types and stats all agree. Four SV sizes in gen_9
  were wrong and were fixed in gen_9.js: Meowscarada 1.5 m, Maushold 2.3 kg, Pawmot 41 kg, Garganacl 240 kg.
- Not covered: Champions' stat-point system (Showdown's `statModify`), its learnsets, and the new abilities (Mega
  Sol, Dragonize, Piercing Drill, Spicy Spray …). The abilities are named in the dex, but battle doesn't
  implement them. Moves are still `allMoves()`. `getBattleSpecies` gen 9 doesn't use the file; a `game` lookup
  does.

## Follow-up: gender forms (2026-12-16)

Meowstic's females are a form of their own (Competitive instead of Prankster as the hidden ability, white). The
dexes list the male default as 100% male and a `Female` form (`MEOWSTIC_F` in xy.js and champions.js) as 100%
female. `battleSpecies.js` joins them:

- `getBattleSpecies` gives such a species the real 50:50 `gender` (`GENDER_FORM_RATIO`, `genderRatio` 50).
  With `gender: 'FEMALE'` it returns the Female form (key `MEOWSTIC_F`). When only an earlier generation lists
  the form (Gen 7–9's dexes leave Meowstic out; XY has it), just her abilities are taken from it. A world dex
  passes the option through (`dex.battleSpecies(id, generation, { gender })`).
- `buildMon` rolls the gender against the 50:50 ratio (`femaleFormEntry`) and takes a female's ability slot from
  her form; `normalizeMon` solves a personality against the same ratio.
- battle's `Battler` looks the species up again with a female's gender, so she battles with her abilities.

Any species given a `Female` form entry is handled the same way (Indeedee and Basculegion in
champions.js already have one, but no generation's lookups read that file). Female sprites are in the `female/` folders of
character's `worlds/_base/pokemon/`, listed in battle's `femaleSprites.js`.
