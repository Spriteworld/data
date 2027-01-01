import { getBattleItemEffect } from './battle/battleEffects.js';

function normalize(s) {
  return s.toLowerCase().replace(/[-_\s]/g, '').replace(/[éèê]/g, 'e');
}

/**
 * Derive a stable snake_case identifier from a display name.
 * 'Poké Ball' → 'poke_ball', "Oak's Parcel" → 'oaks_parcel', 'S.S. Ticket' → 'ss_ticket'.
 * @param {string} name
 * @returns {string}
 */
export function itemIdFromName(name) {
  return name
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

/**
 * The overworld a key item is used in, as the game gives it to the item's `onUse(field)` (docs/items.md "Using a key
 * item"). The item says what it does with it; the game does the doing.
 * @typedef {object} FieldContext
 * @property {boolean} inside - the player is indoors
 * @property {boolean} canBike - the map allows the Bicycle (outdoors, and a few maps that are `inside`)
 * @property {boolean} snowedIn - the snow is too heavy to get on a bike
 * @property {boolean} onBike
 * @property {boolean} onCyclingRoad - the player is on the Cycling Road, where they can't get off the bike
 * @property {(on: boolean, kind?: 'bicycle'|'mach'|'acro') => void} setBike - get on a bike of a kind, or off it
 * @property {boolean} onSurf
 * @property {boolean} canSurfAhead - the tile the player faces is water the mount can go onto: no rock, wall,
 *   building or character on it
 * @property {() => void} surf - get onto the water ahead (getting off is moving onto the shore)
 * @property {boolean} canFishAhead - the tile the player faces is open water, and they are standing still
 * @property {(rod: 'old'|'good'|'super') => void} fish - cast a rod into the water ahead
 * @property {() => void} findItems - look for hidden items around the player and show which way the nearest is
 * @property {() => boolean} waterBerries - water the berry tree the player faces; false if none there is growing
 * @property {() => void} seekRematches - look for beaten trainers around the player who want to battle again
 * @property {boolean} routeTrackerOn - the pause screen lists the wild Pokémon around the player
 * @property {boolean} flyToRoutesOn - Fly can land on the routes the player has been to, not only in towns
 * @property {boolean} jumpUpLedgesOn - the JUMP BOOTS are on: the player can jump up ledges
 * @property {boolean} canFly - the player is outdoors, in a world with places to fly to
 * @property {(opts?: {onCancel?: () => void}) => void} fly - choose a visited place on the map and go there
 * @property {boolean} canEscape - the player is inside a cave or building that Dig and an Escape Rope lead out of
 * @property {() => void} escape - go back to where the player came in
 * @property {(hm: string) => boolean} canUseHm - the player has the HM and its badge ('surf', 'fly')
 * @property {() => void} openTownMap
 * @property {(screen: 'tm-case'|'berry-pouch') => void} openCase - show the bag's TMs and HMs, or its berries
 * @property {() => void} openFameChecker
 * @property {() => void} openTeachyTv
 * @property {number} coins - Game Corner coins in the Coin Case
 * @property {number} repelSteps - steps left of the Repel in effect (0 = none)
 * @property {(steps: number) => void} repel - keep weak wild Pokémon away for this many steps
 */

export default class BaseItem {
  /**
   * @param {object} opts
   * @param {string} [opts.id] - Unique string identifier (see ITEM_IDS). Derived from `name` when omitted.
   * @param {'medicine'|'other'|false} [opts.battleUsage] - Whether the item can be used from the bag in
   *   battle, and how it's picked: 'medicine' opens the party menu (pokeemerald ITEM_B_USE_MEDICINE),
   *   'other' acts straight away (ITEM_B_USE_OTHER: X items, Poké Doll, balls). false = can't be used in battle.
   *   It is only a flag: what the item does comes from the same effect table in and out of battle.
   */
  constructor({
    id,
    name,
    description,
    category = 'other',
    price = 0,
    aliases = [],
    battleUsage = false,
    onUse,
  }) {
    this.id          = id ?? itemIdFromName(name);
    this.name        = name;
    this.description = description;
    this.category    = category;
    this.price       = price;
    this.battleUsage = battleUsage;
    this.onUse       = onUse;

    const auto = new Set();
    auto.add(normalize(name));
    const noAccents = name.replace(/[éèê]/g, 'e');
    if (noAccents !== name) auto.add(normalize(noAccents));
    for (const a of aliases) auto.add(normalize(a));
    this._aliases = [...auto];
  }

  getId() {
    return this.id;
  }

  getName() {
    return this.name;
  }

  getCategory() {
    return this.category;
  }

  getAliases() {
    return this._aliases;
  }

  /** 'medicine' | 'other' | false — see the constructor. */
  getBattleUsage() {
    return this.battleUsage;
  }

  /** True when the item can be chosen from the bag in battle. */
  isBattleUsable() {
    return this.battleUsage !== false;
  }

  /**
   * What the item does (items/battle/battleEffects.js), or null. This is the one effect for the
   * item, like pokeemerald's gItemEffectTable: the same entry applies whether it's used from the
   * overworld bag or the battle bag. `battleUsage` only says whether it can be used in battle.
   * @param {number|object} [generation]
   */
  getEffect(generation) {
    return getBattleItemEffect(this.id, generation);
  }

  /** Does the item do something when used (an `onUse`)? */
  hasUse() {
    return typeof this.onUse === 'function';
  }

  /**
   * Run the item's `onUse`. A medicine's target is the Pokémon; a key item used in the overworld gets the game's
   * `FieldContext` (docs/items.md "Using a key item") and returns true if it did something, false if it can't be used
   * here, or a string: why not, for the game to say.
   * @param {object} target
   * @param {object} [action] - { player, config, … } as the item's onUse expects
   */
  use(target, action) {
    if (typeof this.onUse === 'function') {
      return this.onUse(target, action);
    } else {
      console.warn(`Item ${this.name} does not have a use function defined.`);
      return null;
    }
  }
}
