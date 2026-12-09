import { applyStatStage } from './statStages.js';
import { genNumber, idiv } from './util.js';

/**
 * Confusion self-hit damage: a typeless 40-power physical hit on itself, with no random
 * factor, crit, STAB or type effectiveness (pokeemerald CalculateBaseDamage with
 * TYPE_MYSTERY; pokered/pokecrystal HitConfusion).
 * Gen 1/2 scale both stats down by 4 when either is over 255. Gen 3+ burn halves it.
 *
 * @param {{level:number, attack:number, defense:number, attackStage?:number, defenseStage?:number, burned?:boolean}} p
 * @param {number|object} [generation=3]
 * @returns {number}
 */
export function confusionDamage(p, generation = 3) {
  const gen = genNumber(generation);
  let atk = applyStatStage(p.attack, p.attackStage ?? 0, gen);
  let def = applyStatStage(p.defense, p.defenseStage ?? 0, gen);
  if (gen <= 2 && (atk > 255 || def > 255)) {
    atk = Math.max(1, idiv(atk, 4));
    def = Math.max(1, idiv(def, 4));
  }
  let dmg = idiv(idiv((idiv(2 * p.level, 5) + 2) * 40 * atk, Math.max(1, def)), 50);
  if (gen >= 3 && p.burned) dmg = idiv(dmg, 2);
  return Math.max(1, dmg + 2);
}
