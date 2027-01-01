import { is } from './util.js';
import { feature } from './features.js';
import { abilitySet, targetAbilities } from './abilityDamage.js';

/**
 * Critical-hit chance.
 *
 * Gen 1 (pokered CriticalHitTest): T = baseSpeed/2; ×2 (cap 255) without Focus Energy,
 *   /2 with it (the Focus Energy bug, with the faithfulBugsGen1 battle feature; off, it ×4); then /2 for a normal move or ×4 (cap 255 each
 *   doubling) for a high-crit move. Crit if rand(256) < T.
 * Gen 2 (pokecrystal BattleCommand_Critical): Chansey + Lucky Punch or Farfetch'd + Stick
 *   is stage 2 and skips everything else; otherwise Focus Energy +1, high-crit move +2,
 *   Scope Lens +1. Chances 17, 32, 64, 85, 128 out of 256.
 * Gen 3 (pokeemerald Cmd_critcalc): 2×Focus Energy + high-crit effect + Scope Lens +
 *   2×species item, capped at 4. Crit if Random() % {16, 8, 4, 3, 2}[stage] == 0.
 * Super Luck adds a stage (Gen 3 stage system and later); a Mold Breaker attacker ignores Battle / Shell Armor.
 * Gen 4–5: same stages as Gen 3. Gen 6: 1/16, 1/8, 1/2, 1/1. Gen 7+: 1/24, 1/8, 1/2, 1/1.
 * The `critStages` battle feature picks the system ('gen1' … 'gen7'; its default follows the
 * generation) and `useModernCritMultiplier` the damage (×1.5 instead of ×2).
 *
 * A crit happens when `rng.int(outOf) < threshold`.
 */

const GEN2_CHANCES = [17, 32, 64, 85, 128, 128, 128];
const GEN3_DENOMS = [16, 8, 4, 3, 2];
const GEN6_DENOMS = [16, 8, 2, 1];
const GEN7_DENOMS = [24, 8, 2, 1];

/**
 * @typedef {object} CritParams
 * @property {number}  [power]         - Move power; 0 never crits (Gen 1/2 check this)
 * @property {number}  [highCrit]      - Move meta critStage (1 = high-crit move)
 * @property {boolean} [focusEnergy]   - Focus Energy / Dire Hit active
 * @property {number}  [extraStages]   - Gen 3+: further stages (Dragon Cheer: 1, or 2 for a Dragon type)
 * @property {string}  [holdEffect]    - Attacker hold effect key, e.g. 'SCOPE_LENS', 'LUCKY_PUNCH', 'STICK'
 * @property {string}  [species]       - Attacker species name (for Lucky Punch / Stick)
 * @property {number}  [baseSpeed]     - Gen 1 only: attacker's base Speed
 * @property {string|string[]}  [defenderAbility] - Battle Armor / Shell Armor block crits (Gen 3+)
 * @property {string|string[]}  [attackerAbility] - Super Luck +1 stage; Mold Breaker ignores Battle / Shell Armor
 * @property {boolean} [cannotCrit]    - Any other reason the move cannot crit
 */

function speciesCritItem(p) {
  return (is(p.holdEffect, 'LUCKY_PUNCH') && is(p.species, 'CHANSEY'))
    || (is(p.holdEffect, 'STICK') && is(p.species, 'FARFETCHD'));
}

/**
 * Crit stage and chance for an attack.
 * @param {CritParams} p
 * @param {number|object} [generation=3]
 * @returns {{stage:number, threshold:number, outOf:number}} threshold 0 = cannot crit
 */
export function getCritChance(p, generation = 3) {
  const system = feature(generation, 'critStages');
  // A defender only has an ability with the `abilities` battle feature on.
  const atkAbility = abilitySet(p.attackerAbility);
  const defAbility = targetAbilities(atkAbility, abilitySet(p.defenderAbility));
  const blocked = p.cannotCrit || p.power === 0 || defAbility.has('BATTLE_ARMOR') || defAbility.has('SHELL_ARMOR');

  if (system === 'gen1') {
    let t = (p.baseSpeed ?? 0) >> 1;
    if (!p.focusEnergy) t = Math.min(255, t << 1);
    else t = feature(generation, 'faithfulBugsGen1') ? t >> 1 : Math.min(255, t << 2);
    if (p.highCrit) t = Math.min(255, Math.min(255, t << 1) << 1);
    else t >>= 1;
    return { stage: p.highCrit ? 1 : 0, threshold: blocked ? 0 : t, outOf: 256 };
  }

  if (system === 'gen2') {
    let stage;
    if (speciesCritItem(p)) stage = 2;
    else stage = (p.focusEnergy ? 1 : 0) + (p.highCrit ? 2 : 0) + (is(p.holdEffect, 'SCOPE_LENS') ? 1 : 0);
    return { stage, threshold: blocked ? 0 : GEN2_CHANCES[Math.min(stage, 6)], outOf: 256 };
  }

  const raw = (p.focusEnergy ? 2 : 0) + (p.highCrit ? 1 : 0)
    + (p.extraStages ?? 0) + (is(p.holdEffect, 'SCOPE_LENS') ? 1 : 0) + (speciesCritItem(p) ? 2 : 0) + (atkAbility.has('SUPER_LUCK') ? 1 : 0);
  const denoms = { gen3: GEN3_DENOMS, gen6: GEN6_DENOMS, gen7: GEN7_DENOMS }[system];
  const stage = Math.min(raw, denoms.length - 1);
  return { stage, threshold: blocked ? 0 : 1, outOf: denoms[stage] };
}

/**
 * Roll for a critical hit. Consumes one rng call only when a crit is possible.
 * @param {CritParams} p
 * @param {{int:function(number):number}} rng
 * @param {number|object} [generation=3]
 * @returns {boolean}
 */
export function rollCrit(p, rng, generation = 3) {
  const { threshold, outOf } = getCritChance(p, generation);
  if (threshold <= 0) return false;
  if (threshold >= outOf) return true;
  return rng.int(outOf) < threshold;
}

/** Damage multiplier for a crit: ×2 (Gen 1–5; Gen 1 doubles the level instead), ×1.5 with `useModernCritMultiplier` (Gen 6+). */
export function critMultiplier(generation = 3) {
  return feature(generation, 'useModernCritMultiplier') ? 1.5 : 2;
}

