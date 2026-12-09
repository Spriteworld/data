import { genNumber, idiv } from './util.js';

/**
 * Damage of one Beat Up strike by one party member.
 *
 * - Gen 3 (pokeemerald Cmd_trydobeatup): member base Attack × power × (level·2/5 + 2) / target
 *   base Defense / 50 + 2; Helping Hand ×15/10, then a crit doubles it. No random factor, STAB or
 *   type effectiveness.
 * - Gen 2 (pokecrystal BattleCommand_BeatUp → DamageCalc → DamageVariation): the same stats
 *   through the regular formula ((level·2/5 + 2) × power × atk / def / 50, capped at 997, + 2;
 *   a crit doubles the level), then × roll / 255 (roll 217–255).
 *
 * @param {{attack:number, defense:number, level:number, power:number, crit?:boolean,
 *   helpingHand?:boolean, roll?:number}} p - `attack` / `defense` are base stats (Gen 2 wild
 *   enemy: its real stats); `roll` is the Gen 2 random factor (omit for the max roll)
 * @param {number|object} [generation=3]
 * @returns {number}
 */
export function beatUpDamage(p, generation = 3) {
  const gen = genNumber(generation);
  const defense = Math.max(1, p.defense);
  if (gen <= 2) {
    const level = p.crit ? p.level * 2 : p.level;
    let dmg = idiv(idiv((idiv(level * 2, 5) + 2) * p.power * p.attack, defense), 50);
    dmg = Math.min(dmg, 997) + 2;
    return idiv(dmg * (p.roll ?? 255), 255);
  }
  let dmg = idiv(idiv(p.attack * p.power * (idiv(p.level * 2, 5) + 2), defense), 50) + 2;
  if (p.helpingHand) dmg = idiv(dmg * 15, 10);
  if (p.crit) dmg *= 2;
  return dmg;
}
