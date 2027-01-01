# Items

Bag items are classes in `src/items/`, exported together as `Items` (`Items.Potion`, `Items.Pokeball`, …). Held items live separately in `src/items/held/` (`getHeldItem`, the per-generation `HELD_ITEMS_GEN2` / `HELD_ITEMS_GEN3` / `HELD_ITEMS_LATER` tables).

## String ids

Every item has a **unique, stable string id** in snake_case. Use it whenever code needs to refer to an item: bag entries, mart stock, script commands, save data. Don't use a numeric id or the display name.

```js
import { Items, ITEM_IDS } from '@spriteworld/data';

ITEM_IDS.POTION        // 'potion'
new Items.Potion().id  // 'potion'
new Items.Potion().getId()
```

- **Derived by default.** `BaseItem` builds the id from `name` with `itemIdFromName()`: it strips accents and punctuation, lowercases, and joins words with `_`. So `'Poké Ball'` → `'poke_ball'`, `'S.S. Ticket'` → `'ss_ticket'`, `"Oak's Parcel"` → `'oaks_parcel'`.
- **Explicit when needed.** Pass `id` to `super({ id, name, … })` when the derived id would be awkward, e.g. `'Cut (HM01)'` → `id: 'hm01_cut'` and `'RageCandyBar'` → `id: 'rage_candy_bar'`. `BallItem` passes `id` through.
- **Never change an id once it's in use.** Saves store bag contents by id. Renaming an item's display name is safe only if its id stays the same, so set `id` explicitly before renaming.

## `ITEM_IDS`

`src/items/itemIds.js` is a static, frozen map from the upper-cased id to the id (`POTION: 'potion'`). It's a literal rather than computed, so it's greppable. `src/items/itemIds.test.js` fails if:

- two items share an id,
- an id isn't snake_case,
- an item has no matching `ITEM_IDS` entry (or vice versa).

When you add an item, add its class to `src/items/index.js` and its entry to `itemIds.js`.

## In and out of battle

This follows the Gen 3 decomps (pokeemerald `src/data/items.h`, `src/item_use.c`):

- **One bag.** The player has one inventory, used in the overworld and in battle. The battle bag is the same bag opened in a battle mode; there's no separate battle inventory.
- **`battleUsage` is just a flag.** It says whether an item can be chosen from the bag in battle, and how it's targeted. It doesn't hold an effect.
  - `'medicine'`: opens the party menu (pokeemerald `ITEM_B_USE_MEDICINE`): potions, status heals, revives, ethers, drinks.
  - `'other'`: acts straight away on the active battler or the battle (`ITEM_B_USE_OTHER`): X items, Guard Spec., Dire Hit, Poké Doll, Fluffy Tail, and every ball (via `BallItem`).
  - `false` (the default): can't be used in battle; key items, vitamins, Rare Candy, stones, etc.

  `item.getBattleUsage()` returns the flag and `item.isBattleUsable()` tests it.
- **One effect per item.** What an item does is one entry per generation in `src/items/battle/battleEffects.js` (from pokeemerald `item_effects.h`, pokecrystal and pokered). Like `gItemEffectTable`, that entry applies wherever the item is used. Get it with `item.getEffect(generation)` or `getBattleItemEffect(id, generation)`. Balls are the exception: their catch logic lives in `BallItem`. `src/items/battleUsage.test.js` keeps the flag and the table in step: an item has a battle effect in some generation if and only if it's flagged (balls aside), and `'medicine'` items have `medicine`/`pp` effects while `'other'` items have `stat`/`escape` effects.
- **Used up immediately.** An item used in battle is gone from the bag; running away or losing doesn't refund it.
- **Items wild Pokémon hold** are in `src/items/wild/` (`scripts/gen-wild-held-items.mjs`, from the decomps), a table per group of games: Crystal, Emerald, FireRed / LeafGreen and later ones. `rollWildHeldItem(speciesId, { rng, generation, game, compoundEyes })` rolls one.
- **Held items** belong to the Pokémon, not the bag. A held item consumed or stolen in a Gen 3 battle is gone for good: the battle writes the change back to the party Pokémon.
- **Enemy trainers** have no bag. Their items are a list in the trainer data (`gTrainers[].items`), each spent once.
- **Evolution items** (the stones, the Link Cable) aren't battle items either: `getItemEvolution(speciesId, item, mon, generation)`
  says what one makes of a Pokémon, and `isEvolutionItem(item, generation)` whether it is one. The Link Cable gives the
  evolution a trade would (`getTradeEvolution`); a held Everstone stops them from Gen 2.
- **Vitamins and PP items** (HP Up … Carbos, PP Up, PP Max) aren't battle items. Their effect on a Pokémon is
  `applyVitamin` / `applyPpUp` in `src/pokemon/statItems.js`, per generation; see `docs/StoredMon.md`.

## Using a key item

A key item that does something when the player uses it in the overworld (from the bag, or with the registered-item
key) says what in its `onUse(field)`. `field` is the game's overworld (`FieldContext` in `src/items/BaseItem.js`):
what the item needs to know (`inside`, `canBike`, `snowedIn`, `onBike`, `onCyclingRoad`, `onSurf`, `canSurfAhead`, `canFishAhead`, `routeTrackerOn`, `flyToRoutesOn`, `jumpUpLedgesOn`, `canFly`, `canEscape`, `coins`, `repelSteps`,
`canUseHm(hm)`) and what it can do (`setBike(on, kind)`, `surf()`, `fish(rod)`, `fly()`, `escape()`, `openTownMap()`, `openCase(screen)`, `openFameChecker()`, `openTeachyTv()`, `findItems()`, `waterBerries()`, `seekRematches()`, `repel(steps)`). The game does the doing. `onUse` returns true when
the item did something, false when it can't be used here, so the game can say it isn't the time, or a string saying
why not. An ordinary item with an `onUse(field)` (the Repels) works the same way; the game uses one up when it returns
true. `item.hasUse()` says
whether the item has an `onUse`; `item.use(field)` runs it.

- **Bicycle:** gets off, except on Cycling Road (`onCyclingRoad`: "You can't dismount your BIKE here."); or gets on where the map allows it (`canBike`: outdoors and a few maps inside), unless the snow is too heavy (`snowedIn`). Never while surfing. The Mach Bike and Acro Bike are the same item with another `kind` (`'mach'`, `'acro'`).
- **Surf (HM03):** once `canUseHm('surf')`, gets onto the water ahead, if nothing is on it (`canSurfAhead`: no rock,
  wall, building or character). Not while surfing: the player gets off by moving onto the shore. From the bike is
  fine; the bike is put away.
- **Fly (HM02):** once `canUseHm('fly')`, opens the map to pick where to land (`canFly`: outdoors, in a world with places to
  fly to).
- **Escape Rope:** back outside, from a cave (`canEscape`). Used up.
- **Old Rod, Good Rod, Super Rod:** `fish('old' / 'good' / 'super')` into the water ahead (`canFishAhead`), on foot, on the
  bike or surfing.
- **Town Map:** opens it.
- **DexNav:** works by being in the bag (the game lists the area's wild Pokémon on its pause screen). Using it says so,
  unless the game has the list switched off (`routeTrackerOn`).
- **Sky Chart:** works by being in the bag (Fly can land on the routes the player has been to). Using it says so, unless
  the game has that switched off (`flyToRoutesOn`).
- **Jump Boots:** work by being in the bag (the player can jump up ledges). Using them says so, unless the game has that
  switched off (`jumpUpLedgesOn`).
- **TM Case, Berry Pouch:** `openCase('tm-case' / 'berry-pouch')`.
- **Fame Checker, Teachy TV:** open their screens (`openFameChecker`, `openTeachyTv`).
- **VS Seeker:** `seekRematches()`, not indoors.
- **Itemfinder:** `findItems()`.
- **Wailmer Pail:** `waterBerries()`, which waters the berry tree ahead.
- **Coin Case:** says how many `coins` it holds.
- **Repel, Super Repel, Max Repel:** `repel(100 / 200 / 250)`, unless one is still in effect (`repelSteps`).

A key item with no `onUse` (the Poké Flute, the story items) does what the map says: the game runs the map's script
for that item where the player stands (character `docs/scriptables.md`, "Item triggers").

## Catalogue items

Items that need no code of their own (TMs, berries, held items, valuables, mail) have no class. They come from the
**Gen 3 item catalogue**, `ITEM_CATALOG_GEN3` in `src/items/catalog/gen_3.js`: every item pokeemerald defines, with
its name, price, bag pocket and description. It is generated from pokeemerald `src/data/items.h` and
`src/data/text/item_descriptions.h` (TM and HM move names from pokeemerald-expansion) by
`node scripts/gen-item-catalog.mjs`.

- **Ids** are the decomp constants in snake_case (`ITEM_STAR_PIECE` → `'star_piece'`), so they match `ITEM_IDS` and
  the held-item tables. A TM or HM is its number and move, `'tm01_focus_punch'` / `'hm01_cut'`, named
  `'Focus Punch (TM01)'` as the HM classes are; its entry carries `move`.
- **`catalogItem(id)`** builds a plain `BaseItem` from an entry. Its category files it in a pocket: `'tm'`, `'hm'`,
  `'berry'`, `'balls'`, `'key'`, else `'other'`. The HM classes are `'hm'` too, so all machines share the TMs & HMs
  pocket. `machineMove(id)` is the move id a TM or HM teaches; `canLearnMachine(species, moveId)` says whether a
  species can learn it (`src/learnsets/machines`, docs/BattleRules.md). It does nothing when used; a held item's effect comes from
  `getHeldItem` by the same id.
- **`catalogItems(ids | test)`** builds several, for a world's item list:
  `catalogItems(id => /^tm\d\d_/.test(id))` gives all 50 TMs. An unknown id throws.

An item that has a class uses the class, not the catalogue. A few class ids differ from the constant (`parlyz_heal`
for `ITEM_PARALYZE_HEAL`), so don't register both.

## What belongs here

Only **generic** items belong in this package: things that show up across games and regions, like medicine, balls, vitamins, battle items, evolution stones, the Link Cable, TMs/HMs, rods, the bikes, the other key items with a use (above) and the Kanto fossils (Dome Fossil, Helix Fossil, Old Amber).

**World- or story-specific** items (Oak's Parcel, S.S. Ticket, Silph Scope, Devon Goods, Magma Emblem, Red Scale, …) live with the world that uses them, in `character/worlds/<world>/items/`. They subclass `BaseItem` from this package and set an explicit `id`, which must not clash with any id in `ITEM_IDS`. See `character/docs/worlds.md`.
