import * as MOVE_TYPES from '../../moves/definitions';
import { calcTypeEffectiveness } from '../../types';
import { STATS } from '../../stats';
// Import the leaf modules directly — going through `../../utilities` pulls in
// `showdown.js` which imports the top-level index, creating a circular chain
// through `moves/movedex` → `moves/gen_2` that leaves class defaults undefined
// during test execution.
import { random } from '../../utilities/random.js';
import { percentChance } from '../../utilities/percentChance.js';
import { GEN_3 } from '../../generations';

export default class CalcDamage {

  /**
   * Calculates damage and all modifier values for one attack.
   * @param {object} attkPokemon - Attacking BattlePokemon
   * @param {object} enemyPokemon - Defending BattlePokemon
   * @param {object} move - Move instance
   * @param {object} [vars={}] - Optional modifier overrides (e.g. { random: 0.95 })
   * @param {import('../../generations').GenerationConfig} [generation=GEN_3] - Active generation rules
   * @return {{ damage: number, critical: number, stab: number, typeEffectiveness: number, burn: number, random: number }}
   */
  static calculate(attkPokemon, enemyPokemon, move, vars, generation = GEN_3) {
    const category = generation.getCategory(move);

    if (category === MOVE_TYPES.STATUS) {
      return {
        damage: 0
      };
    }

    let level = attkPokemon.level;
    let attackStat = attkPokemon.stats[
      category === MOVE_TYPES.PHYSICAL
        ? STATS.ATTACK
        : STATS.SPECIAL_ATTACK
    ];
    let defenceStat = enemyPokemon.stats[
      category === MOVE_TYPES.PHYSICAL
        ? STATS.DEFENSE
        : STATS.SPECIAL_DEFENSE
    ];
    let power = move.power;

    let others = {...{
      critical: (
        typeof generation.calcCritChance === 'function'
          ? generation.calcCritChance(attkPokemon, attkPokemon.modifiers.critical)
          : this.calcCritChance(attkPokemon.modifiers.critical, generation)
      ) ? generation.critMultiplier : 1,
      stab: attkPokemon.types.includes(move.type) ? 1.5 : 1,
      typeEffectiveness: (() => {
        const chartKeys  = Object.keys(generation.typeChart?.TYPES ?? {});
        if (!chartKeys.length || !chartKeys.includes(move.type)) return 1;
        const defTypes   = (enemyPokemon.types ?? []).filter(t => chartKeys.includes(t));
        return defTypes.length
          ? calcTypeEffectiveness(move.type, defTypes, generation.typeChart)
          : 1;
      })(),
      burn: this.calcBurnPower(attkPokemon.modifiers.burn, attkPokemon.ability.name, category === MOVE_TYPES.PHYSICAL),
    }, ...vars};

    let Step1, Step2, Step3, Step4;
    Step1 = (Math.trunc((2 * level) / 5) + 2) * power;
    Step2 = Math.trunc(Step1 * (attackStat / defenceStat));
    Step3 = Math.trunc(Step2 / 50) + 2;
    Step4 = this.calcOtherVars(Step3, others, move);

    return {
      damage: Step4,
      ...others
    };
  }

  /**
   * Calculates the full 16-roll damage range for a move.
   * @param {object} attkPokemon
   * @param {object} enemyPokemon
   * @param {object} move
   * @param {import('../../generations').GenerationConfig} [generation=GEN_3]
   * @return {number[]} Array of 16 damage values (random factor 0.85–1.00)
   */
  static calcDamageRange(attkPokemon, enemyPokemon, move, generation = GEN_3) {
    let range = [];
    let base = 0.85;

    for (let i = 0; i < 16; i++) {
      range.push(
        this.calculate(attkPokemon, enemyPokemon, move, {
          random: parseFloat((base + (i / 100)).toFixed(2))
        }, generation).damage
      );
    }

    return range;
  }

  /**
   * Applies all modifier multipliers to the base damage value.
   * @param {number} total - Base damage before modifiers
   * @param {object} vars - Modifier values (critical, stab, typeEffectiveness, etc.)
   * @param {object} move
   * @return {number}
   */
  static calcOtherVars(total, vars, move) {
    let others = {...{
      targets: 1,
      weather: 1,
      critical: 1,
      stab: 1,
      typeEffectiveness: 1,
      burn: 1,
      random: parseFloat(random(0.85, 1).toFixed(2)),
    }, ...vars};

    if (others.critical > 1) {
      console.log('CRITICAL HIT! ('+move.name+')');
    }

    Object.values(others).forEach((value) => {
      total = Math.trunc(total * value);
    });
    return total;
  }

  /**
   * Determines whether an attack is a critical hit based on stage and generation rules.
   * @param {number} [critLevel=1] - Critical hit stage (1 = base rate)
   * @param {import('../../generations').GenerationConfig} [generation=GEN_3]
   * @return {boolean}
   */
  static calcCritChance(critLevel = 1, generation = GEN_3) {
    const stages = generation.critStages;
    if (critLevel < 1 || critLevel > stages.length) return false;
    return percentChance(stages[critLevel - 1]);
  }

  /**
   * Returns the burn damage multiplier for physical moves.
   * Burn halves physical attack damage unless the attacker has Guts.
   * @param {boolean} burned
   * @param {string} abilityName
   * @param {boolean} moveIsPhysical
   * @return {number} 0.5 or 1
   */
  static calcBurnPower(burned, abilityName, moveIsPhysical) {
    if (burned && abilityName !== 'guts' && moveIsPhysical) {
      return 0.5;
    }

    return 1;
  }
}
