# Spriteworld/Data

`@spriteworld/data`: the Pokémon data and rules behind Spriteworld. It holds species (Gens 1–9), moves
(Gens 1–8), abilities, items, type charts and learnsets, and the battle rules (formulas, move / ability / item attrs, battle features)
that the battle engine (`@spriteworld/battle`) and the game (`@spriteworld/character`) read.

Plain JavaScript (ES modules and JSDoc), consumed from source (`src/index.js`; ignore the stale `dist/`).
Fair warning: This has had AIs all over it. A lot of information in these has either been hand picked, AI'd or come from the pokemon decomp projects.

## Quick start

```bash
npm install
npm test             # tests (`npm run test:watch` for watch mode)
```

```js
import { getMoveDef, getBattleSpecies, getHeldItem, Mechanics, WEATHER } from '@spriteworld/data';

getMoveDef('thunder', 3).attrs;            // a move's battle view and attrs, for one generation
getHeldItem('heat_rock', 4)?.holdEffect;   // 'HEAT_ROCK' (null before Gen 4)
Mechanics.feature(3, 'iceWeather');        // 'HAIL'; 'SNOW' from Gen 9
Mechanics.isSunny(WEATHER.HARSH_SUN);      // true
```

## Ground rules

- **Every calculation takes a generation**, as a number or a `GEN_N` config object (default Gen 3).
- **Rules that changed between generations are battle features** (`mechanics/features.js`), modelled on
  pokeemerald-expansion's `B_*` defines. Code reads the feature, not the generation, so a world can mix them.
- **Pure functions:** nothing in `mechanics/` reads global state or calls `Math.random`.
- Read move data through `getMoveDef(id, generation)` only.

## Layout

| Path | What's there |
|---|---|
| `src/pokedex/`, `src/dex/` | Species data per generation, `getBattleSpecies`, the `GEN_N` configs, world dexes (`createDex`), Pokédex texts, habitats and formes |
| `src/moves/` | Move table (`moveTable.js`, latest-gen values) plus per-gen overrides (`genOverrides.js`), `getMoveDef`, move attrs |
| `src/abilities/` | Abilities and their attrs (Gen 3, Gens 4–5, later ones) |
| `src/items/` | Bag items (`Items`, `ITEM_IDS`), balls, battle item effects, held items (`getHeldItem`) |
| `src/mechanics/` | Formulas and rules: accuracy, crits, damage, turn order, catch, EXP, status, features, rulesets |
| `src/weather.js` | Weather keys and families: Gen 3's four, fog, the Gen 6 primal weathers, Gen 9 snow, the map-only ones (light fog, wind, volcanic ash); rocks, Utility Umbrella |
| `src/pokemon/` | Stored Pokémon (`buildStoredMon`), stats, natures, the damage formula |
| `src/types/`, `src/learnsets/` | Type charts per generation; level-up, TM / HM, tutor and egg-move learnsets |
| `scripts/` | Generators that build tables from the decomps, pokeemerald-expansion, PokeRogue and Pokémon Showdown |

## Docs

- [Battle rules](docs/BattleRules.md): the contract with the battle engine (ctx port, hooks, attrs, weather)
- [Moves](docs/moves.md), [Items](docs/items.md), [World dexes](docs/Dex.md), [Stored Pokémon](docs/StoredMon.md)
- [Refactor plan](docs/RefactorPlan.md) and [Decomp integration](docs/DecompIntegration.md) (records of past work)

## Contributing

If any data is incorrect please submit a Pull Request to fix it.
If you want any new data adding to the package, add it via a Pull Request.
If you want any new functionality... Pull Request!

Package will be getting published to NPM when its usable enough.

### Special Thanks:
Below are a list of people that helped out with this project in some way.. Thanks All :D
 - xLink
 - PrudenGaming
 - ProPokeNoob
 - SaggingRufus
 - Jezzabel
