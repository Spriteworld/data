# World dexes (`createDex`)

A **world dex** is a world's version of the Pokémon data. It covers which species exist, the order of the Pokédex, and the world's changes to species data, evolutions and level-up learnsets. It is plain, JSON-safe data (a **DexSpec**) layered over this package's tables. Nothing is copied: an empty spec is the plain data for the game's generation.

```js
import { createDex, Mechanics } from '@spriteworld/data';

const dex = createDex({
  game: 'POKEMON FIRE',
  species: 'gen_1',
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
| `getEvolutions(id, generation)` / `getLevelUpEvolution` | the world's evolutions |
| `getLevelUpLearnset(id, generation)` / `getLevelUpMoves` | the world's level-up learnset |
| `getMachineLearnset(id, generation)` / `canLearnMachine` | the world's TM / HM learnset (a `copyOf` species learns its base's) |
| `buildMon` / `buildStoredMon` | pass `dex` (a Dex or a spec) or a generation carrying one. Species, moves (learnset mode and random mode) and stats follow it, and `game` / `generation` default to the dex's. |
| `resolveSpecies(species, game, dex)` | resolves the world's species names, new species included |

The battle engine builds the Dex from `BattleConfig.dex` (battle docs/Integration.md) and puts it on `rules`. That way the battle species, level-up moves learned in battle and pending evolutions all follow the world.

## DexSpec

| Field | Default | Meaning |
|---|---|---|
| `id` | `game` | A name for error messages |
| `game` | `'POKEMON FIRE'` | `GAMES` value: the base species data (that game's dex first, then the generation tables) |
| `generation` | the game's | Generation for the base data and for move resolution |
| `species` | `'national'` | Which species the world has. Choices:<br>• `'national'`: every species up to the generation (386 for FireRed)<br>• `'game'`: the game's own dex (FireRed: 151)<br>• `'gen_N'`<br>• `[min, max]`: a range of national ids<br>• a list of ids or names<br>New species (`copyOf`) are always members. |
| `regional` | `[]` | Pokédex order: the listed species first (all must be members), then the rest by national id. `regionalIds()` is this list, or the game's own dex plus the new species when there is none. |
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
| `evolutions` | Replaces the species' evolutions; `[]` means it doesn't evolve. Each entry is `{ method, value, target }`: `method` is an `EVOLUTION_METHOD` value (`LEVEL`, `ITEM`, `TRADE`, `TRADE_ITEM`, `FRIENDSHIP`, …), `value` is the level, item name and so on, and `target` is an id or name. |
| `evolutionsAdd` | Evolutions added after the existing ones |
| `learnset` | Replaces the level-up learnset: `[[level, move], …]`, with moves given by name or id |
| `learnsetAdd` | Moves added, inserted in level order |
| `learnsetRemove` | Moves removed, by name or id |

Evolutions into species the world doesn't have are dropped. For example, Golbat doesn't evolve in a `'gen_1'` world.

Bad specs throw when the dex is built, not mid-game. That covers unknown species, moves, targets or evolution methods, a new id without `copyOf` or `name`, an unknown base stat key, and a regional entry that isn't a member.

## Dex API

| Member | |
|---|---|
| `createDex(spec)` | The Dex for a spec, cached per spec object. A Dex passes through unchanged. |
| `resolve(idOrName)` | National id of any species the data or the world knows, or null |
| `has(idOrName)` | Whether the world has the species |
| `ids()` / `list()` | The world's species in dex order, as ids or as entries |
| `regionalNumber(idOrName)` | 1-based number in dex order |
| `regionalIds()` | The regional Pokédex (see `regional`) |
| `getEntry(idOrName)` | Dex-file-shaped entry (`nat_dex_id`, `species`, `types`, `base_stats`, …) with the world's changes. It works for non-members too. The files' own `evolutions` notes are removed, because `getEvolutions` is the source of truth. |
| `getPokemonById`, `getPokemonBySpecies`, `pokedex` | Same as `Pokedex` (`pokedex` holds members only) |
| `battleSpecies(idOrName, generation?)` | Battle species data with the world's changes |
| `getEvolutions(idOrName)` / `getPreEvolutions(idOrName)` | Evolution objects (members only) / the ids that evolve into it |
| `getLevelUpLearnset(idOrName)` / `getLevelUpMoves(idOrName, level)` | `[[level, moveId], …]` / move ids learned at exactly that level |
| `getMachineLearnset(idOrName)` | Move ids of the TMs and HMs it can learn: a `copyOf` species' base's, else the data table's |
| `toJSON()` | The spec, so a battle config holding a Dex survives a JSON clone |

## Not covered yet

- **Changing TM/HM compatibility, tutor compatibility, egg moves.** The TM/HM table (`learnsets/machines`) and the egg moves (`learnsets/eggMoves`) follow `copyOf` but have no override fields yet; tutor moves have no base table. They would be added as `machines` / `eggMoves` override fields.
- **Sprites for new species.** A new id needs its own front, back and icon sprites in the world's assets. The game shows whatever `PokemonSprite` finds for that id.
- **World-wide evolution rules**, such as "trade evolutions become level 36". For now you write them per species with `evolutions`.
- **Wild-encounter and trainer tables.** These stay in the world's maps and scripts. A species they name that the world doesn't have is skipped or falls back.
