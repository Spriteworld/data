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

  /**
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
