/**
 * Shared helpers for data/src/mechanics. All mechanics are pure: they take a
 * `generation` (GEN_N config object or a number, default 3) and either explicit
 * random rolls or an rng port `{ int(n), chance(num, den) }` (data's RNG class
 * implements it).
 */

/** Physical types in Gen 1–3 (category is decided by type). */
export const PHYSICAL_TYPES_GEN1_3 = new Set([
  'NORMAL', 'FIGHTING', 'FLYING', 'POISON', 'GROUND', 'ROCK', 'BUG', 'GHOST', 'STEEL',
]);

/**
 * Generation number from a GEN_N config object or a number.
 * @param {number|{gen:number}|undefined} generation
 * @returns {number}
 */
export function genNumber(generation) {
  if (typeof generation === 'number') return generation;
  return generation?.gen ?? 3;
}

/**
 * Normalises an ability / item / effect name to UPPER_SNAKE:
 * 'Huge Power', 'huge-power', 'HUGE_POWER' → 'HUGE_POWER'.
 * @param {string|null|undefined} name
 * @returns {string}
 */
export function normalizeKey(name) {
  if (!name) return '';
  return String(name).trim().replace(/['’]/g, '').replace(/[\s\-]+/g, '_').replace(/[^A-Za-z0-9_]/g, '').toUpperCase();
}

/**
 * True when `name` normalises to `key`. `name` may be a list (a battler's ability and PokeRogue passive): true when
 * any of them does.
 * @param {string|null|undefined|Array<string|null|undefined>} name
 * @param {string} key
 */
export const is = (name, key) => (Array.isArray(name) ? name.some(n => normalizeKey(n) === key) : normalizeKey(name) === key);

/**
 * Whether a battler view's ability or PokeRogue passive is `key` (names are normalised).
 * @param {{ability?: string|null, passive?: string|null}|null|undefined} view
 * @param {string} key - Upper-snake ability key
 */
export const abilityIs = (view, key) => !!view && is([view.ability, view.passive], key);

/** Integer division as the games do it (truncate toward zero; inputs are non-negative). */
export const idiv = (a, b) => Math.floor(a / b);

/**
 * Whether a move type is physical in Gen 1–3.
 * @param {string} type
 */
export const isPhysicalType = type => PHYSICAL_TYPES_GEN1_3.has(normalizeKey(type));

const STATUS_ALIASES = {
  BURN: ['BURN', 'BURNED', 'BRN'],
  POISON: ['POISON', 'POISONED', 'PSN', 'TOXIC', 'TOX', 'BADLY_POISONED'],
  PARALYZE: ['PARALYZE', 'PARALYZED', 'PARALYSIS', 'PAR'],
  SLEEP: ['SLEEP', 'ASLEEP', 'SLP'],
  FREEZE: ['FREEZE', 'FROZEN', 'FRZ'],
  TOXIC: ['TOXIC', 'TOX', 'BADLY_POISONED'],
};

/**
 * Whether a non-volatile status value matches a status kind. With no kind, whether
 * there is any status at all. Accepts data's STATUS values ('BURNED', 'PARALYZED' …)
 * and short forms.
 * @param {string|null|undefined} status
 * @param {'BURN'|'POISON'|'PARALYZE'|'SLEEP'|'FREEZE'|'TOXIC'} [kind]
 */
export function hasStatus(status, kind) {
  const s = normalizeKey(status);
  if (!s || s === 'NONE' || s === 'OK') return false;
  return kind ? STATUS_ALIASES[kind].includes(s) : true;
}

/** Self-Destruct / Explosion across the gens' effect names. */
export const isExplosionEffect = effect => ['EXPLODE_EFFECT', 'SELFDESTRUCT', 'EXPLOSION'].includes(normalizeKey(effect));
