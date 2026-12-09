import { gen_1, gen_2, gen_6 } from '../types/index.js';
import { genNumber, normalizeKey } from './util.js';
import { feature } from './features.js';

/** The chart behind each `typeChart` value (gen_3 is gen_2's table). */
const CHARTS = { gen1: gen_1, gen2: gen_2, modern: gen_6 };

/**
 * The type-effectiveness multipliers (×10) that apply to a move, in the order the
 * game applies them to damage. The `typeChart` battle feature picks the chart in any generation: 'gen1'
 * (pokered), 'gen2' (pokecrystal / pokeemerald, the chart until Gen 5) or 'modern' (Gen 6+, Fairy).
 * Gen 1–3 walk the decomp table of 'gen1' / 'gen2' (types/gen_N.js MATCHUPS) in order (a row matches if
 * the defender has its defending type; a mono-type defender matches once); Gen 4+ and the modern chart
 * derive one entry per defender type.
 *
 * Ghost on Psychic is ×0 with the faithfulBugsGen1 battle feature (the Gen 1 bug) and ×2 without, in any chart.
 *
 * Strong winds (Delta Stream, Gen 6) make a move that is super effective on the Flying type neutral on it
 * (pokeemerald-expansion: a Flying defender's ×2 becomes ×1; the other type still counts).
 *
 * @param {string} moveType
 * @param {string[]} defenderTypes
 * @param {number|object} [generation=3]
 * @param {{foresight?: boolean, strongWinds?: boolean}} [opts] - Foresight/Odor Sleuth: skip Normal/Fighting→Ghost;
 *   strongWinds: the weather is strong winds
 * @returns {number[]} e.g. [20, 5]; empty = neutral
 */
export function getTypeMultipliers(moveType, defenderTypes, generation = 3, opts = {}) {
  const gen = genNumber(generation);
  const atk = normalizeKey(moveType);
  const defs = [...new Set((defenderTypes ?? []).filter(Boolean).map(normalizeKey))];
  const chart = CHARTS[feature(generation, 'typeChart')];
  const ghostPsychic = feature(generation, 'faithfulBugsGen1') ? 0 : 20;
  if (gen <= 3 && chart.MATCHUPS) {
    const { MATCHUPS: rows, FORESIGHT_INDEX: foresightIndex } = chart;
    const end = opts.foresight ? foresightIndex : rows.length;
    const out = [];
    for (let i = 0; i < end; i++) {
      const [a, d, m] = rows[i];
      if (a !== atk || !defs.includes(d) || (opts.strongWinds && d === 'FLYING' && m === 20)) continue;
      out.push(a === 'GHOST' && d === 'PSYCHIC' ? ghostPsychic : m);
    }
    return out;
  }
  return defs.flatMap(d => {
    if (atk === 'GHOST' && d === 'PSYCHIC') return [ghostPsychic];
    if (chart.IMMUNITY[atk]?.includes(d)) {
      return opts.foresight && d === 'GHOST' && (atk === 'NORMAL' || atk === 'FIGHTING') ? [] : [0];
    }
    if (chart.STRENGTH[atk]?.includes(d)) return opts.strongWinds && d === 'FLYING' ? [] : [20];
    if (chart.RESIST[atk]?.includes(d)) return [5];
    return [];
  });
}

/**
 * Combined effectiveness as a float (0, 0.25, 0.5, 1, 2, 4).
 * @param {string} moveType
 * @param {string[]} defenderTypes
 * @param {number|object} [generation=3]
 * @param {{foresight?: boolean, strongWinds?: boolean}} [opts]
 */
export function getTypeEffectiveness(moveType, defenderTypes, generation = 3, opts = {}) {
  return getTypeMultipliers(moveType, defenderTypes, generation, opts).reduce((acc, m) => acc * (m / 10), 1);
}

/**
 * pokered AIGetTypeEffectiveness, the Gen 1 trainer AI's own type check (AIMoveChoiceModification3): it walks the
 * same table but stops at the first row matching either of the defender's types, so the other type's row is never
 * read (the "type bug": Ice on Water / Flying reads only the first row it meets). Not used for damage.
 * @param {string} moveType
 * @param {string[]} defenderTypes
 * @param {number|object} [generation=1]
 * @returns {number} 0, 0.5, 1 or 2
 */
export function gen1AiTypeEffectiveness(moveType, defenderTypes, generation = 1) {
  const first = getTypeMultipliers(moveType, defenderTypes, generation)[0];
  return first === undefined ? 1 : first / 10;
}

/**
 * Classify an effectiveness value for messages.
 * @param {number} eff
 * @returns {'immune'|'notVeryEffective'|'effective'|'superEffective'}
 */
export function effectivenessLabel(eff) {
  if (eff === 0) return 'immune';
  if (eff < 1) return 'notVeryEffective';
  if (eff > 1) return 'superEffective';
  return 'effective';
}
