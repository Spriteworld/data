# World dexes (`createDex`)

A **world dex** is a world's version of the Pokémon data. It covers which species exist, the order of the Pokédex, and the world's changes to species data, evolutions and level-up learnsets. It is plain, JSON-safe data (a **DexSpec**) layered over this package's tables. Nothing is copied: an empty spec is the plain data for the game's generation.

```js
import { createDex, Mechanics } from '@spriteworld/data';

const dex = createDex({
  game: 'POKEMON FIRE',
  species: [1, 251],
  pokemon: {
    EEVEE:   { evolutions: [{ method: 'LEVEL', value: 25, target: 'espeon' }] },
    PIKACHU: { types: ['ELECTRIC', 'STEEL'], baseStats: { attack: 70 }, learnsetAdd: [[26, 'Surf']] },
    10001:   { copyOf: 'pikachu', name: 'voltmouse', displayName: 'Voltmouse', types: ['ELECTRIC', 'DARK'] },
  },
});

dex.getEvolutions('eevee');          // [Evolution LEVEL 25 → 196]
dex.battleSpecies('pikachu').types;  // ['ELECTRIC', 'STEEL']

// Carry it on the generation object, so every data lookup follows the world:
const rules = Mechanics.withFeatures(3, {}, dex);   // { gen, features, dex }
```

Source: `src/dex/dex.js`. Tests: `src/dex/dex.test.js`.

## How lookups follow a dex

A dex rides on the generation object: `withFeatures(gen, features, dex)` returns `{gen, features, dex}`. The base lookups check `generation.dex` by duck typing. They don't import `dex.js`, so there are no import cycles.

| Lookup | With a dex on `generation` |
|---|---|
| `getBattleSpecies(id, { generation })` | `dex.battleSpecies(id, generation)`: the world's types, base stats, abilities, growth and so on. The `typeChart` feature still picks Fairy typings for species the world doesn't retype. `game` is ignored. |
| `getEvolutions(id, generation)` / `getLevelUpEvolution`, `getItemEvolution`, `getTradeEvolution` | the world's evolutions (`isEvolutionItem` looks at the plain data) |
| `getLevelUpLearnset(id, generation)` / `getLevelUpMoves` | the world's level-up learnset |
| `getMachineLearnset(id, generation)` / `canLearnMachine` | the world's TM / HM learnset (a `copyOf` species learns its base's) |
| `getTutorLearnset(id, generation)` / `canLearnFromTutor`, `getEggMoves(id, generation)` | the world's tutor and egg moves, in the same way |
| `buildMon` / `buildStoredMon` | pass `dex` (a Dex or a spec) or a generation carrying one. Species, moves (learnset mode and random mode) and stats follow it, and `game` / `generation` default to the dex's. |
| `resolveSpecies(species, game, dex)` | resolves the world's species names, new species included |

The battle engine builds the Dex from `BattleConfig.dex` (battle docs/Integration.md) and puts it on `rules`. That way the battle species, level-up moves learned in battle and pending evolutions all follow the world.

## DexSpec

| Field | Default | Meaning |
|---|---|---|
| `id` | `game` | A name for error messages (`'dex'` without a `game`) |
| `game` | `'POKEMON FIRE'` | `GAMES` value: the base species data (that game's dex first, then the generation tables) |
| `generation` | the game's | Generation for the base data and for move resolution |
| `species` | `'national'` | Which species the world has. Choices:<br>• `'national'`: every species up to the generation (386 for FireRed)<br>• `'game'`: the game's own dex (FireRed: 151)<br>• `'gen_N'`: the species introduced in generation N<br>• `[min, max]`: a range of national ids<br>• a list of ids or names<br>New species (`copyOf`) are always members. |
| `regional` | `[]` | Pokédex order: the listed species first (all must be members), then the rest by national id. `regionalIds()` is this list, or the game's own dex plus the new species when there is none. |
| `laterAbilities` | `false` | In a Gen 3 or 4 game, species also have the second and hidden abilities Generations 5 to 7 gave them, marked `later: true` in the entry's `abilities`. `buildStoredMon` never picks one of those: pass `ability` to give it. A species whose `pokemon` entry sets `abilities` has only those. |
| `pokemon` | `{}` | Changes per species, keyed by national id or species name (see below). An id the data doesn't know is a new species. |

### Species overrides (`pokemon[key]`)

| Field | Meaning |
|---|---|
| `copyOf` | Base species (id or name) a new species copies: data, evolutions and learnset. Required for an unknown id. |
| `name` | Species name. Required for a new species. It is lowercased, and lookups by it work. |
| `displayName` | Display name (`getSpeciesDisplayName`) |
| `types` | `['ELECTRIC', 'STEEL']` |
| `baseStats` | `{ hp, attack, defense, spAttack, spDefense, speed }`, merged over the base |
| `abilities` | `['LIGHTNING_ROD', …]` |
| `growth` | `GROWTH` value |
| `catchRate`, `baseExp` | numbers |
| `evYield` | `{ attack: 2 }` (same stat keys as `baseStats`) |
| `gender` | gender ratio, as in the dex files |
| `category`, `dexText` | Its Pokédex category without "POKéMON" (`'SEED'`) and its description |
| `evolutions` | Replaces the species' evolutions; `[]` means it doesn't evolve. Each entry is `{ method, value, target }`: `method` is an `EVOLUTION_METHOD` value (`LEVEL`, `ITEM`, `TRADE`, `TRADE_ITEM`, `FRIENDSHIP`, …), `value` is the level, item name and so on, and `target` is an id or name. |
| `evolutionsAdd` | Evolutions added after the existing ones |
| `learnset` | Replaces the level-up learnset: `[[level, move], …]`, with moves given by name or id |
| `learnsetAdd` | Moves added, inserted in level order |
| `learnsetRemove` | Moves removed, by name or id |

Evolutions into species the world doesn't have are dropped. For example, Golbat doesn't evolve in a `'gen_1'` world.

Bad specs throw when the dex is built, not mid-game. That covers unknown species, moves, targets or evolution methods, a new id without `copyOf` or `name`, an unknown base stat key, types that aren't one or two type names, and a regional entry that isn't a member.

## Dex API

| Member | |
|---|---|
| `createDex(spec)` | The Dex for a spec, cached per spec object. A Dex passes through unchanged. |
| `resolve(idOrName)` | National id of any species the data or the world knows, or null |
| `has(idOrName)` | Whether the world has the species |
| `ids()` / `list()` | The world's species in dex order, as ids or as entries |
| `regionalNumber(idOrName)` | 1-based number in dex order |
| `regionalIds()` | The regional Pokédex (see `regional`) |
| `getEntry(idOrName)` | Dex-file-shaped entry (`nat_dex_id`, `species`, `types`, `base_stats`, …) with the world's changes. It works for non-members too. Evolutions aren't in it: `getEvolutions` is the source of truth. |
| `getPokemonById`, `getPokemonBySpecies`, `pokedex` | Same as `Pokedex` (`pokedex` holds members only) |
| `battleSpecies(idOrName, generation?, { gender }?)` | Battle species data with the world's changes; `gender: 'FEMALE'` gives the Female form of a species that has one (Meowstic) |
| `getEvolutions(idOrName)` / `getPreEvolutions(idOrName)` | Evolution objects (members only) / the ids that evolve into it |
| `getLevelUpLearnset(idOrName)` / `getLevelUpMoves(idOrName, level)` | `[[level, moveId], …]` / move ids learned at exactly that level |
| `getTutorLearnset(idOrName)` | Move ids of the tutor moves it can learn, in the same way |
| `getMachineLearnset(idOrName)` | Move ids of the TMs and HMs it can learn: a `copyOf` species' base's, else the data table's |
| `getEggMoves(idOrName)` | Move ids of its egg moves, in the same way |
| `getDexText(idOrName)` | Its Pokédex texts, `{ category, text, size }`: the description is LeafGreen's on that game, `size` the figures the games draw the size comparison with (null from #494), and a `copyOf` species has its base's. Null past #649, unless the species sets `category` or `dexText`. |
| `getFormes(idOrName)` | The formes the Pokédex can show in the world's generation, `[{ name, sprite, entry }]`, the plain one first: `sprite` is the picture's name (`pokemon/front/<sprite>.png`) and `entry` the fields it has different (types, base_stats, abilities, height, weight). Empty for a species with only one, and for a `copyOf` species. |
| `toJSON()` | The spec, so a battle config holding a Dex survives a JSON clone |

## Pokédex texts and habitats

`scripts/gen-dex-entries.mjs` writes both from the decomps (`decomps/`), so don't edit them by hand:

- `dexEntries.js`: each species' category, description and size-comparison figures. #1–386 are pokefirered's, #387–493 pokeplatinum's and #494–649 pokebw2's. Read them through `dex.getDexText`.
- `dexHabitats.js`: `DEX_HABITATS`, FireRed's nine POKéMON HABITATS in order, each `{ id, pages }` with up to four species a page. Every one of the 386 is on one page.

## Formes

`scripts/gen-species-formes.mjs` writes `formes.js` from Pokémon Showdown's data (`decomps/pokemon-showdown`), so don't edit it by hand. Its `PICTURED` table pairs each forme with its picture's number; a forme with no usable picture is left out. Its `LOOKS` table adds the formes that differ only in looks (and Arceus's, which differ in type). Read it through `dex.getFormes`, or `src/dex/formeLookup.js` without a dex:

- `findForme(id, forme, generation)`: one forme by name, in any case; null for the plain one or one the generation doesn't have.
- `getBattleSpecies(id, { generation, forme })`: the species as that forme, with its types, base stats, abilities and weight, and its name in `forme`. A stored Pokémon's `forme` ([StoredMon.md](StoredMon.md)) gets there through `storedStats` and the battle's `Battler`. The EVs it gives are still the species' own: the table doesn't have the formes'.
- `formeArt(id, forme)`: its pictures' names, `{ sprite, icon }` (`pokemon/front/<sprite>.png`, `pokemon/icons/<icon>.png`).

## Not covered yet

- **Changing TM/HM compatibility, tutor compatibility, egg moves.** The TM/HM table (`learnsets/machines`) and the egg moves (`learnsets/eggMoves`) follow `copyOf` but have no override fields yet, and neither do the tutor moves (`learnsets/tutors`). They would be added as `machines` / `eggMoves` / `tutors` override fields.
- **Sprites for new species.** A new id needs its own front, back and icon sprites in the world's assets. The game shows whatever `PokemonSprite` finds for that id.
- **World-wide evolution rules**, such as "trade evolutions become level 36". For now you write them per species with `evolutions`.
- **Wild-encounter and trainer tables.** These stay in the world's maps and scripts. A species they name that the world doesn't have is skipped or falls back.
