import { validate } from '../../utilities/validate';
import { genNumber } from '../../mechanics/util.js';
import { statValidation } from './statValidation';
import { NATURES } from '../natures/definitions';
import { STATS } from '../../stats';

/**
 * Calculates a pokemon stat.
 * @param {string} stat - STATS key
 * @param {number} level
 * @param {string} nature - NATURES key
 * @param {object} baseStats
 * @param {object} ivs
 * @param {object} evs
 * @param {object} [generation] - GenerationConfig; when gen <= 2, uses the Gen 1-2 formula
 * @return {number}
 */
export function calcStat(stat, level, nature, baseStats, ivs, evs, generation) {
  stat = stat.toUpperCase();
  const errors = validate({stat, level, nature, baseStats, ivs, evs}, {
    'stat': {
      'test': value => Object.values(STATS).includes(value),
      'error': 'stat is invalid!',
    },
    'baseStats': {
      'test': value => statValidation(value, 'baseStats'),
      'error': 'baseStats doesnt have all necessary keys',
    },
    'ivs': {
      'test': value => statValidation(value, 'ivs'),
      'error': 'ivs doesnt have all necessary keys',
    },
    'evs': {
      'test': value => statValidation(value, 'evs'),
      'error': 'evs doesnt have all necessary keys',
    }
  });

  if (errors.length > 0) {
    for (const { message } of errors) {
      throw message;
    }
  }

  level = parseInt(level) || 1;
  if (level > 100) {
    level = 100;
  }

  const gen = genNumber(generation);

  if (gen <= 2) {
    return calcStatGen1(stat, level, baseStats, ivs, evs);
  }

  let baseIvEv = Math.floor(
    2 * parseInt(baseStats[stat])
    + parseInt(ivs[stat])
    + Math.floor((parseInt(evs[stat]) / 4))
  );

  let natureCalc = getNatureWeighting(stat, nature || NATURES.HARDY.name);

  if (stat === STATS.HP) {
    return Math.floor(baseIvEv * level / 100 + level + 10);
  }

  return Math.floor(Math.floor(baseIvEv * level / 100 + 5) * natureCalc);
}

/**
 * Gen 1-2 stat formula. Uses DVs (0-15) instead of IVs (0-31),
 * stat experience instead of EVs, and no natures.
 * IVs are treated as DVs (clamped to 0-15), EVs as stat experience.
 * @param {string} stat
 * @param {number} level
 * @param {object} baseStats
 * @param {object} ivs - treated as DVs (0-15)
 * @param {object} evs - treated as stat experience (0-65535)
 * @return {number}
 */
function calcStatGen1(stat, level, baseStats, ivs, evs) {
  const base = parseInt(baseStats[stat]) || 0;
  const dv = Math.min(15, parseInt(ivs[stat]) || 0);
  const statExp = parseInt(evs[stat]) || 0;
  // pokered CalcStat: ceil(sqrt(statExp)) capped at 255, then / 4.
  const statExpBonus = Math.floor(Math.min(255, Math.ceil(Math.sqrt(statExp))) / 4);

  if (stat === STATS.HP) {
    return Math.floor(((base + dv) * 2 + statExpBonus) * level / 100) + level + 10;
  }

  return Math.floor(((base + dv) * 2 + statExpBonus) * level / 100) + 5;
}

/**
 *
 * @param  string nature NATURES
 * @param  string stat STATS
 * @return float
 */
export function getNatureWeighting(stat, nature) {
  if (typeof nature === 'object') {
    nature = nature.name;
  }
  nature = nature.toUpperCase();
  if (Object.values(NATURES).map(nat => nat.name).includes(nature) === false) {
    throw 'Nature "' + nature + '" is invalid!';
  }
  let natureEffect = NATURES[nature];

  if (natureEffect.increase === natureEffect.decrease) {
    return 1;
  }
  if (natureEffect.increase.toUpperCase() === stat.toUpperCase()) {
    return 1.1;
  }
  if (natureEffect.decrease.toUpperCase() === stat.toUpperCase()) {
    return 0.9;
  }
  return 1;
}
