import { genNumber } from './util.js';
import { FORMAT_LAYOUT, BATTLE_TYPE } from '../battleEnums.js';

/**
 * Battle rulesets: which battle formats a world allows, against which battle types, plus default battle
 * options and per-format settings. Plain data, merged onto the generation's defaults; battle features
 * (features.js) stay the switch for single rules. See battle-pr/docs/BattleTypes.md#rulesets.
 *
 * ```js
 * // character/worlds/<world>/battleRuleset.js (M12), passed to the engine as config.ruleset
 * export default {
 *   formats: ['single', 'double', 'triple', 'horde'],
 *   formatTypes: { horde: ['wild'] },
 *   options: { maxTurns: 500 },
 *   horde: { catchWhenOneLeft: true },
 *   boss: { actionsPerTurn: 2 },
 *   raid: { turnLimit: 10, faintLimit: 4, reviveAfter: 1 },
 * };
 * ```
 *
 * @typedef {object} BattleRuleset
 * @property {string[]} formats - FORMAT_LAYOUT ids a battle may use
 * @property {Object.<string, string[]>} formatTypes - BATTLE_TYPE values each format allows (every format listed)
 * @property {object} options - Defaults for the battle's own `options` (engine BattleConfig), which override them
 * @property {{catchWhenOneLeft: boolean}} horde - true: a ball can be thrown once one wild Pokémon is left;
 *   false: a ball can be thrown at any of the horde's Pokémon
 * @property {{actionsPerTurn: number}} boss - Actions a turn for a boss whose spec doesn't set its own
 * @property {RaidRules} raid - Raid battle rules
 */

/**
 * @typedef {object} RaidRules
 * @property {boolean} canRun - Whether the player's side can run from a raid (default false)
 * @property {number|null} turnLimit - After this many turns the raid is lost (null: no limit)
 * @property {number|null} faintLimit - Once this many of the player side's Pokémon have fainted in all, the raid is
 *   lost (null: no limit)
 * @property {number|null} reviveAfter - A fainted raid Pokémon comes back at full HP after sitting out this many
 *   turns (0: at the end of the turn it fainted; null: it stays fainted)
 * @property {boolean} catchOnWin - Each human trainer may throw one ball at the beaten boss (default true)
 */

const BOTH = Object.freeze([BATTLE_TYPE.WILD, BATTLE_TYPE.TRAINER]);
const WILD = Object.freeze([BATTLE_TYPE.WILD]);

/**
 * Formats each generation's games have (mainline; boss, raid and sextuple are ours, so no generation
 * has them): Gens 1–2 single, Gens 3–4 double, Gen 5 triple, Gen 6 triple and horde; Gen 7 dropped both.
 * @param {number} gen
 */
const mainlineFormats = gen => [
  'single',
  ...(gen >= 3 ? ['double'] : []),
  ...(gen === 5 || gen === 6 ? ['triple'] : []),
  ...(gen === 6 ? ['horde'] : []),
];

/** Battle types per format by default: hordes and raids are wild only. */
const DEFAULT_FORMAT_TYPES = Object.freeze({ horde: WILD, raid: WILD });

const BOOL = { ok: v => typeof v === 'boolean', what: 'true or false' };
const COUNT = { ok: v => Number.isInteger(v) && v >= 1, what: 'a whole number of 1 or more' };
const orNull = (check, what) => ({ ok: v => v === null || check.ok(v), what: `${what ?? check.what} or null` });

/** Per-format blocks: each setting's default and a check of a value. */
const BLOCKS = Object.freeze({
  horde: { catchWhenOneLeft: { default: true, ...BOOL } },
  boss: { actionsPerTurn: { default: 1, ...COUNT } },
  raid: {
    canRun: { default: false, ...BOOL },
    turnLimit: { default: null, ...orNull(COUNT) },
    faintLimit: { default: null, ...orNull(COUNT) },
    reviveAfter: { default: null, ...orNull({ ok: v => Number.isInteger(v) && v >= 0 }, 'a whole number of 0 or more') },
    catchOnWin: { default: true, ...BOOL },
  },
});

const KEYS = ['formats', 'formatTypes', 'options', ...Object.keys(BLOCKS)];

/** Every format id, for a ruleset that allows them all (tests, the dev harness, the fuzz). */
export const ALL_FORMATS = Object.freeze(Object.keys(FORMAT_LAYOUT));

/**
 * The default ruleset of a generation: the formats its games have, horde and raid wild only, no option defaults.
 * @param {number|object} generation
 * @returns {BattleRuleset}
 */
export function defaultRuleset(generation) {
  const gen = genNumber(generation);
  return {
    formats: mainlineFormats(gen),
    formatTypes: Object.fromEntries(ALL_FORMATS.map(f => [f, [...(DEFAULT_FORMAT_TYPES[f] ?? BOTH)]])),
    options: {},
    ...Object.fromEntries(Object.entries(BLOCKS).map(([k, b]) => [k, Object.fromEntries(Object.entries(b).map(([s, d]) => [s, d.default]))])),
  };
}

const isObject = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const isFormat = f => Object.hasOwn(FORMAT_LAYOUT, f);

/**
 * Validate a world's ruleset overrides and merge them onto the generation's defaults. `formats` replaces the
 * list; `formatTypes` replaces the list of each format it names; `options` and the per-format blocks merge
 * key by key (`options.extras` one level deeper). Throws an Error naming the problem: an unknown key, format
 * or battle type, or a value a setting doesn't take.
 * @param {number|object} generation
 * @param {object} [overrides]
 * @returns {Readonly<BattleRuleset>} frozen
 */
export function resolveRuleset(generation, overrides = {}) {
  const out = defaultRuleset(generation);
  if (overrides === undefined || overrides === null) overrides = {};
  if (!isObject(overrides)) throw new Error('A battle ruleset must be an object');
  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined) continue;
    if (!KEYS.includes(key)) throw new Error(`Unknown battle ruleset key "${key}" (${KEYS.join(', ')})`);
    if (key === 'formats') {
      if (!Array.isArray(value) || !value.length) throw new Error('ruleset.formats must be a non-empty list of formats');
      const bad = value.find(f => !isFormat(f));
      if (bad !== undefined) throw new Error(`ruleset.formats: unknown format "${bad}" (${ALL_FORMATS.join(', ')})`);
      out.formats = [...new Set(value)];
    } else if (key === 'formatTypes') {
      if (!isObject(value)) throw new Error('ruleset.formatTypes must map formats to battle types');
      for (const [f, types] of Object.entries(value)) {
        if (!isFormat(f)) throw new Error(`ruleset.formatTypes: unknown format "${f}" (${ALL_FORMATS.join(', ')})`);
        if (!Array.isArray(types) || types.some(t => !BOTH.includes(t))) {
          throw new Error(`ruleset.formatTypes.${f} must be a list of battle types (${BOTH.join(', ')})`);
        }
        out.formatTypes[f] = [...new Set(types)];
      }
    } else if (key === 'options') {
      if (!isObject(value)) throw new Error('ruleset.options must be an object');
      if (value.extras !== undefined && !isObject(value.extras)) throw new Error('ruleset.options.extras must be an object');
      out.options = { ...value, ...(value.extras ? { extras: { ...value.extras } } : {}) };
    } else {
      if (!isObject(value)) throw new Error(`ruleset.${key} must be an object`);
      for (const [s, v] of Object.entries(value)) {
        const setting = BLOCKS[key][s];
        if (!setting) throw new Error(`Unknown battle ruleset setting "${key}.${s}" (${Object.keys(BLOCKS[key]).join(', ')})`);
        if (v === undefined) continue;
        if (!setting.ok(v)) throw new Error(`ruleset.${key}.${s} must be ${setting.what}, got ${JSON.stringify(v)}`);
        out[key][s] = v;
      }
    }
  }
  for (const k of Object.keys(out)) Object.freeze(out[k]);
  for (const f of Object.keys(out.formatTypes)) Object.freeze(out.formatTypes[f]);
  if (out.options.extras) Object.freeze(out.options.extras);
  return Object.freeze(out);
}

/**
 * Why a ruleset refuses a format and battle type, or null when it allows them.
 * @param {BattleRuleset} ruleset - from resolveRuleset
 * @param {string} format
 * @param {string} type - BATTLE_TYPE
 * @returns {string|null}
 */
export function rulesetRefusal(ruleset, format, type) {
  if (!ruleset.formats.includes(format)) {
    return `The battle ruleset doesn't allow ${format} battles (allowed: ${ruleset.formats.join(', ')})`;
  }
  if (!ruleset.formatTypes[format].includes(type)) return `A ${format} battle can't be a ${type} battle`;
  return null;
}
