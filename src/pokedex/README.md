# Pokedex

Species data is stored **once per generation**, by national dex id. Each game's regional dex holds only its own order and
what differs from its generation.

| File | Export | Holds |
|------|--------|-------|
| `gen_1.js` … `gen_9.js` | `POKEDEX` | National dex of each generation: every species up to #151 … #1025, with that generation's values (no Fairy before gen_6, stat changes from the gen that made them). gen_3 … gen_7 carry every field; gen_1 / gen_2 what those games have; gen_8 types, stats and abilities; gen_9 adds Scarlet / Violet's catch rate, base EXP, growth, friendship and size, for its new species only |
| `rby.js` … `sv.js`, `champions.js` | `GAME_DEX` | A game's regional dex in regional order, one line per entry: the regional `id`, `nat_dex_id`, `form` (only when not `''`) and the fields where the game differs from its generation's national entry (a Mega or regional form's types / stats / abilities, Black / White's Gen 5 differences, …) |
| `passives.js` | `SPECIES_PASSIVES`, `getSpeciesPassive` | PokeRogue's passive ability per species, by national dex id (`scripts/gen-passives.mjs`) |
| `gameDexes.js` | `GAME_DEXES`, `NATIONAL_DEXES`, `mergeGameDex`, `GAME_DEX_GENERATION` | Merges each `GAME_DEX` over its generation's national file into the full per-game dex (`{ id, ...national, nat_dex_id, form, ...own }`, nested values copied). Everything else reads these |

The dex files are generated (`scripts/gen-species-*.mjs`, table in `docs/BattleRules.md`): Gens 1–5 from the decomps, Gens 6–9 (and the types and stats of `gen_5.js`) from pokeemerald-expansion, and `champions.js`, which has no decomp, from Pokémon Showdown's data (`gen-species-champions.mjs`). The generators
write the national file first and then the game files, diffed against it, through `scripts/lib/dexFile.mjs`
(`writeDex`, `thinGameEntry`; `loadDex` reads a game file back merged). Don't hand-edit them: change the generator, or
for a field no decomp has, the national entry.

`src/pokedex/gameDexes.test.js` checks that a game file stores nothing equal to its national value, and `dexData.test.js`
that every merged entry is filled in.

## Games

`utilities/games.js` (`GAME_INFO`) maps each game id to its generation and dex:

| Game | Region | Dex (game file → national file) |
|------|--------|------|
| RED / BLUE / GREEN / YELLOW | kanto | rby → gen_1 |
| GOLD / SILVER / CRYSTAL | johto | gsc → gen_2 |
| RUBY / SAPPHIRE / EMERALD | hoenn | rse → gen_3 |
| FIRE_RED / LEAF_GREEN | kanto | frlg → gen_3 |
| DIAMOND / PEARL | sinnoh | dp → gen_4 |
| PLATINUM | sinnoh | plat → gen_4 |
| HEART_GOLD / SOUL_SILVER | johto | hgss → gen_4 |
| BLACK / WHITE | unova | bw → gen_5 |
| BLACK_2 / WHITE_2 | unova | b2w2 → gen_5 |
| X / Y | kalos | xy → gen_6 |
| OMEGA_RUBY / ALPHA_SAPPHIRE | hoenn | oras → gen_6 |
| SUN / MOON | alola | sm → gen_7 |
| ULTRA_SUN / ULTRA_MOON | alola | usum → gen_7 |
| LETS_GO_PIKACHU / LETS_GO_EEVEE | kanto | lgpe → gen_7 |
| SWORD / SHIELD | galar | swsh → gen_8 |
| BRILLIANT_DIAMOND / SHINING_PEARL / LEGENDS_ARCEUS | sinnoh | plat → gen_4 (generation 8) |
| SCARLET / VIOLET | paldea | sv → gen_9 |
| CHAMPIONS | — | champions → gen_9 (the usable roster of the current regulation, Megas included; no regional numbers, so `id` is the position in national order) |
