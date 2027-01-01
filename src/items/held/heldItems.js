import { HELD_ITEMS_GEN2 } from './gen_2.js';
import { HELD_ITEMS_GEN3 } from './gen_3.js';
import { HELD_ITEMS_LATER } from './later.js';
import { genNumber } from '../../mechanics/util.js';
import { getHoldEffectAttrs } from './attrs/index.js';

/**
 * @typedef {object} HeldItemDef
 * @property {string}  id          - snake_case item id ('kings_rock')
 * @property {string}  name        - In-game display name for this generation ("KING'S ROCK")
 * @property {string}  holdEffect  - pokeemerald hold-effect key ('FLINCH')
 * @property {number}  param       - Hold-effect param (percent in Gen 3, 0–255 in Gen 2 …)
 * @property {boolean} [percent]   - RESTORE_HP: `param` is a percentage of max HP, not HP (Sitrus Berry, Gen 4+)
 * @property {boolean} berry       - Berry (Gen 3 POCKET_BERRIES; Gen 2 *BERRY)
 * @property {ReadonlyArray<import('./HeldItemAttr.js').default>} attrs - HeldItemAttr v2 list for the hold effect
 */

// ─── Ids ────────────────────────────────────────────────────────────────────

/** Gen 2 names (and old data ids) for items that have a different Gen 3 id. */
const ALIASES = {
  brightpowder: 'bright_powder',
  silverpowder: 'silver_powder',
  twistedspoon: 'twisted_spoon',
  nevermeltice: 'never_melt_ice',
  blackglasses: 'black_glasses',
  blackbelt: 'black_belt',
  deepseatooth: 'deep_sea_tooth',
  deepseascale: 'deep_sea_scale',
  sitrus: 'sitrus_berry',
  oran: 'oran_berry',
  lum: 'lum_berry',
};

/**
 * Item id in data's snake_case: "King's Rock", 'KINGS_ROCK', 'kings-rock', 'EXP. SHARE' →
 * 'kings_rock' / 'exp_share'.
 * @param {string|null|undefined} item
 * @returns {string} '' for no item
 */
export function normalizeItemId(item) {
  if (!item) return '';
  const id = String(item).toLowerCase().replace(/['’.]/g, '').replace(/[\s-]+/g, '_').replace(/_+/g, '_');
  return ALIASES[id] ?? id;
}

// ─── Lookup ─────────────────────────────────────────────────────────────────

const cache = new Map();

/**
 * What changed for a Gen 3 item from Gen 4 on (pokeemerald-expansion src/data/items.h): the type boosters give 20%
 * (10%, Sea Incense 5%, before) and Sitrus Berry heals a quarter of max HP (30 HP before).
 */
function gen4Changes(id, row) {
  if (row.holdEffect.endsWith('_POWER')) return { param: 20 };
  return id === 'sitrus_berry' ? { param: 25, percent: true } : {};
}

/**
 * The held-item table for a generation: Gen 1–2 → pokecrystal, Gen 3+ → pokeemerald. Gen 1 has no
 * held items of its own; it uses Gen 2's when the heldItems battle feature is on.
 */
const tableGen = gen => (gen <= 2 ? 2 : 3);

/**
 * The hold effect of an item in a generation. Gen 1 uses the Gen 2 table; Gen 4+ the Gen 3
 * table with gen4Changes, plus the later items (later.js) from the generation each came in.
 * Whether held items work at all is the heldItems battle feature.
 * @param {string|null|undefined} item - Any spelling of the item id or name
 * @param {number|object} [generation]
 * @returns {HeldItemDef|null} null when the item does nothing while held (or there is no item)
 */
export function getHeldItem(item, generation) {
  const gen = genNumber(generation);
  const id = normalizeItemId(item);
  if (!id) return null;
  const later = HELD_ITEMS_LATER[id];
  if (later) {
    const key = `later:${gen}:${id}`;
    if (!cache.has(key)) {
      cache.set(key, later.gen <= gen ? Object.freeze({
        id, name: later.name, holdEffect: later.holdEffect, param: later.param, berry: false,
        attrs: getHoldEffectAttrs(later.holdEffect, gen),
      }) : null);
    }
    return cache.get(key);
  }
  const table = tableGen(gen) === 2 ? HELD_ITEMS_GEN2 : HELD_ITEMS_GEN3;
  const key = `${gen >= 4 ? 4 : tableGen(gen)}:${id}`;
  if (cache.has(key)) return cache.get(key);
  const row = table[id];
  const def = row
    ? Object.freeze({
      id, name: row.name, holdEffect: row.holdEffect, param: row.param, berry: !!row.berry,
      attrs: getHoldEffectAttrs(row.holdEffect, Math.max(gen, 2)),
      ...(gen >= 4 ? gen4Changes(id, row) : {}),
    })
    : null;
  cache.set(key, def);
  return def;
}

/** Hold-effect key of an item (null when it has none). */
export function holdEffectOf(item, generation) {
  return getHeldItem(item, generation)?.holdEffect ?? null;
}

/**
 * Display name of an item: the generation's in-game name for a held item, else the id in
 * capitals ('rare_candy' → 'RARE CANDY').
 */
export function heldItemName(item, generation = 3) {
  const def = getHeldItem(item, generation) ?? getHeldItem(item, 3);
  if (def) return def.name;
  return String(item ?? '').replace(/_/g, ' ').toUpperCase();
}

/** Whether a held item's hold effect has an attr on `hook`. */
export function heldItemRunsOn(item, hook, generation) {
  return !!getHeldItem(item, generation)?.attrs.some(a => a.runsOn(hook));
}

export { kingsRockAffects } from './kingsRock.js';
export { restoredHp } from './restoredHp.js';
