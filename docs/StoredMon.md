# The stored Pokémon

One shape for a Pokémon that is kept between battles: character's party (and later its box), battle's MonSpec,
and what battle hands back in `result.party` and `result.catches`. The typedef is `StoredMon` in
`src/pokemon/storedMon.js`; why it exists and how the projects move to it is in `character/docs/BattleWiring.md`.

```js
{
  pid: 7, species: 1, level: 12, exp: 1500, nickname: 'Bulby',
  personality: 0x8A3F12C4, tid: 31337, sid: 4242,      // Gen 3+
  nature: 'MODEST', gender: 'FEMALE', ability: 'OVERGROW',
  item: 'oran_berry', hp: 20, status: null,
  moves: [{ id: 33, pp: 20, ppUps: 0 }],
  ivs: { hp, attack, defense, spAttack, spDefense, speed },
  evs: { hp, attack, defense, spAttack, spDefense, speed },  // + special in Gen 1/2
  pokerus: { strain: 1, days: 4 } | null,
  friendship: 70, ball: 'poke_ball',
  metLevel: 5, metLocation: 'ROUTE 1', otName: 'RED',   // optional
  traded: true,                                         // optional: from an in-game trade, so it gains more EXP
  abilitySlot: 0,                                       // optional: 0, 1 or 'hidden'
  markings: 9,                                          // optional: the PC's marks, bits 1 ● 2 ■ 4 ▲ 8 ♥
  forme: 'ATTACK',                                      // optional: a Deoxys, say
}
```

- **Stat keys** are `hp`, `attack`, `defense`, `spAttack`, `spDefense`, `speed` (`STORED_STAT_KEYS`), the keys
  battle's `evSpec()` returns. Gen 1/2 keep DVs (0–15) in `ivs` and stat exp (0–65535) in `evs`, with
  Special in `evs.special`.
- **Moves** are `{id, pp, ppUps}`: data move id, current PP, PP Ups applied (0–3). Max PP is
  `maxPp(def.pp, ppUps, generation)`, never stored.
- **Shininess is not stored.** `isShiny(mon, generation)` works it out (below).
- **`hp` unset means full.** `item` is the held item id; `ball` the ball it was caught in.
- **`forme`** is the name of the species' forme it is ([Dex.md](Dex.md#formes)), in any case. Unset, or one its
  generation doesn't have, is the plain one. Its stats and its battles follow it.
- **`abilitySlot`** is set when the Pokémon evolves (`evolvedAbility(mon, into, dex)`,
  `src/pokemon/evolutions/evolvedAbility.js`). It keeps its slot and has what the new species has there: Swift Swim
  Magikarp becomes Intimidate Gyarados, and hidden Rattled becomes hidden Moxie. From a species with one regular ability
  to one with two, the personality's lowest bit picks. The slot is kept because a species in the middle of a line may
  have fewer abilities: Run Away Caterpie, Shed Skin Metapod, Tinted Lens Butterfree. A Pokémon without the field has the
  slot its species has its ability in (`abilitySlotOf`). An ability its species doesn't have stays as it is, unless it is
  one of an earlier stage's: `outgrownAbility(mon, dex)` gives what it should have evolved into, for old saves.
- **Met and OT** are optional and only shown by the summary's INFO page (its trainer memo and `OT/`):
  `metLevel` the level it was caught or received at, `metLocation` the place name then, `otName` its original
  trainer's name. Missing ones read "met somewhere" / the player's name when `tid` is the player's.
- **Dead** (character's permadeath rule) is `dead: true`, with `death` saying where and how
  (`character/src/utilities/deathRecord.js`). Both go when it is brought back.
- **An egg** has `isEgg: true`. Its `friendship` counts the egg cycles left (as the games do), and `metLevel` is 0. It
  has the Pokémon's own species, moves and IVs, but it can't battle, hold a nickname or take items. `hatchEgg` turns it
  into the Pokémon; a hatched one keeps `metLevel: 0`, which the trainer memo reads as "hatched".
- **Pokérus** is `{strain, days}` (pokeemerald keeps both in one byte). `days > 0` is infected, `days === 0` is
  cured (EVs still double), `null` is never had it.

## Personality (Gen 3+)

`src/pokemon/personality.js`, after pokeemerald `CreateBoxMon`, `GetNatureFromPersonality`, `GetGenderFromSpeciesAndPersonality` and `IsShinyOtIdPersonality`:

| | From |
|---|---|
| Nature | `NATURE_ORDER[p % 25]` (`natureFromPersonality`) |
| Gender | female if the species threshold `> (p & 0xFF)`; threshold = `min(254, floor(female% × 255 / 100))`, so 12.5% → 31 (`genderFromPersonality`, `genderThreshold`). Fixed and genderless species ignore it |
| Ability slot | `p & 1`, when the species has two (`abilitySlotFromPersonality`) |
| Shiny | `tid ^ sid ^ (p >>> 16) ^ (p & 0xFFFF) < 8`; 16 from Gen 6 (`shinyValue`, `shinyThreshold`). The threshold is 65536 / the `shinyRate` battle feature |

`isShiny(mon, generation)`:

- **Gen 1:** never.
- **Gen 2:** from the DVs (pokecrystal `CheckShininess`): Defense, Speed and Special 10, Attack one of 2, 3, 6, 7, 10, 11, 14, 15. IVs above 15 are clamped, as battle reads them.
- **Gen 3+:** from personality and OT IDs. A Pokémon without them falls back to an old `shiny` / `isShiny` flag.

`solvePersonality({rng16, tid, sid, shiny, nature, gender, genderField, generation})` rolls personalities until
the constraints hold, as the games re-roll for a forced nature or gender. A forced shiny builds the low half from
the high half and the OT, so it doesn't take 8192 tries. It returns `null` after `maxTries` (a stuck test rng).

## `buildMon`

Gen 3+ Pokémon are built personality-first: OT IDs, then the personality, then nature, gender and ability from it, then moves and IVs. Extra hints, read from the overrides and stripped from the output:

- `generation`: defaults to the generation of `dex`, then of `game`. A `withFeatures` object carries battle features.
- `features`: battle-feature overrides on top of that generation (`resolveFeatures`; a bad value throws).
- `dex`: a world dex or its spec ([Dex.md](Dex.md)).
- `movesMode`: `'learnset'` (default), `'random'` or `'4random'`; `movePool` and `learnsets` say what to pick from.
- `maxIvs: true`: IVs of 31. `rng`: the random source.
- `trainer: true`: a trainer's Pokémon. Unless `shiny` is given, it is never shiny while the `canTrainerMonBeShiny`
  battle feature is off, the default in every generation (pokeemerald `OT_ID_RANDOM_NO_SHINY`; Gen 2 trainers have
  fixed, non-shiny DVs). With it on, the normal rule decides.
- `ot: {tid, sid}`: the original trainer. character passes the player's for wild Pokémon and the starter, and the
  gifter's fixed OT for gifts (`character/docs/BattleWiring.md`). Without it a random OT is rolled.
- `shiny`: `true`/`false` forces it (`isShiny` is the old name for this hint), trainer or not. A `nature` or `gender` override becomes a constraint on the personality; a `personality` override is used as is.

Gen 1/2 keep the old roll order (nature, IVs, gender). In Gen 2, `shiny: true` gives shiny DVs and `shiny: false` breaks them.

New Pokémon get `friendship: 70` and `pokerus: null`. Pokérus is caught after battles, never rolled on creation.

**`buildMon` still emits character's old field names** (`heldItem`, `ability: {name}`,
`moves: [{name, pp: {max, current}}]`, `STATS`-keyed IVs/EVs, `isShiny`) alongside `personality`, `tid` and `sid`.
Pass the result through `normalizeMon` to get the stored shape. character has moved over (BattleWiring step 2) and
calls `buildStoredMon`, which does both.

## `normalizeMon(mon, {generation, player: {tid, sid}, rng})`

Turns any old character party Pokémon or `buildMon` output into a `StoredMon`. It doesn't mutate the input, and a stored Pokémon passes through unchanged.

- Renames `heldItem` → `item` and `currentHp` → `hp`. Drops `isShiny`, `shiny` and `generation`.
- `ability: {name}` becomes the name; `'none'` becomes `null`. Gender is upper-cased.
- Moves go through `toStoredMove`: names become ids, and `ppUpsFromMax` works out the PP Ups from an old max. An unknown move keeps its name as its id rather than being dropped.
- IVs and EVs go through `toStoredStats`. `pokerus: true` becomes `{strain: 1, days: 4}` (`toStoredPokerus`).
  Friendship defaults to 70.
- **Gen 3+ without a personality** (an old save):
  - A missing `tid` is the player's, or random when no `player` is given.
  - A missing `sid` is the player's when the tid matches, else random.
  - Then a personality is solved that keeps the Pokémon's nature, gender and old shiny flag.

## `buildStoredMon(species, level, overrides)` and stats

- `buildStoredMon` is `buildMon` followed by `normalizeMon` (`overrides` takes the same hints, `generation` included): a new Pokémon in the
  stored shape. character's party uses it.
- `storedStats(mon, generation, {evs})` gives the stats at the Pokémon's level with stored keys (`hp`, `attack`, …),
  using `calcStats`, as battle does. Gen 1/2 use `evs.special` for both Specials; Shedinja's HP is 1; an unknown species gives null.

## Items and mechanics

`src/pokemon/statItems.js` (pokeemerald `ExecuteTableBasedItemEffect`, pokecrystal `VitaminEffect` / `PPUpEffect`):

- **`applyVitamin(mon, itemId, generation, {place}) → {ok, mon}`**: HP Up, Protein, Iron, Calcium, Zinc and Carbos (`VITAMIN_STATS`).
  - **Gen 3+:** +10 EVs. Refused at 100 in the stat or 510 in all; the result is capped at both.
  - **Gen 1/2:** +2560 stat exp, refused once the high byte reaches 100. Calcium raises Special. There's no Zinc.
  - **Friendship:** +5/+3/+2 from Gen 2, through `levelUpFriendship`, so Soothe Bell, Luxury Ball and being where it was met
    (`metLocation` is `place`) count (Gen 3+).
  - **HP Up** raises current HP by the max HP gained.
- **`applyPpUp(mon, moveIndex, 'pp_up' | 'pp_max', generation) → {ok, mon}`**: one PP Up, or all 3 with PP Max. Current PP rises by the max gained.
  - Refused at 3 PP Ups, on a move whose max PP is under 5 (Sketch; Gen 2 refuses Sketch by name), and for PP Max before Gen 3.
  - PP Up and PP Max are items in `src/items/` (`ITEM_IDS.PP_UP`, `PP_MAX`).

`src/mechanics/pokerus.js` (pokeemerald `pokemon.c`):

| | |
|---|---|
| `givePokerusRandomly(party, rng, gen)` | After a battle. Infects on a 16-bit roll of 0x4000, 0x8000 or 0xC000 (3 in 65536). The slot is re-rolled past empty slots and eggs; a Pokémon that ever had it is skipped. The strain byte is re-rolled until its low 3 bits aren't 0, and a set high nibble keeps only the low 3 bits. Days = `(strain & 3) + 1` |
| `spreadPokerus(party, rng, gen)` | After a battle, on a 1-in-3 roll. Each infected Pokémon passes its strain to a neighbour with none; a Pokémon infected this way doesn't spread it in the same battle |
| `pokerusDayTick(mon, days, gen)` | Once a day. Counts days down; more days than are left, or more than 4, cures it |
| `hasPokerus`, `hadPokerus` | Infected now / ever. An old `true` counts as infected |
| `pokerusState(pokerus)` | `'infected'`, `'cured'` or `null`: what a summary shows (its PKRS pill and cured mark) |

`src/mechanics/breeding.js` (pokefirered `daycare.c`):

| | |
|---|---|
| `daycareCompatibility(a, b, dex)` | How two Pokémon get along, a `COMPATIBILITY` score: 0, 20, 50 or 70 |
| `eggAppears(score, rng)`, `offspringRoll(rng)` | Every `EGG_CHECK_STEPS` (256) steps: whether they have an egg, and the roll it is made from |
| `breedEgg(parents, offspring, {dex, ot, rng})` | The egg: the mother's first stage, three inherited IVs, moves from `eggMoveset` |
| `createEgg(species, {dex, ot, rng})` | A gift egg |
| `hatchEgg(egg, {metLocation, otName, generation})` | The Pokémon it hatches into, level 5 |
| `boardMon`, `daycareLevels`, `daycareCost`, `collectMon` | Leaving a Pokémon at a Day Care, what it gained at 1 EXP a step, what that costs, and having it back |

Gen 2 uses the same rules (decided in BattleWiring). Gen 1 has no Pokérus. `rng` is an `{int(n)}` port (data `RNG`,
battle `BattleRng`) or a `[0, 1)` function. None of these functions mutate their input.

## Known gaps

- Gen 2 gender from the Attack DV isn't ported: Gen 1/2 gender is still rolled against the species ratio.
