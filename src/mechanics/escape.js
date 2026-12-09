import { genNumber, idiv, is } from './util.js';
import { feature } from './features.js';

/**
 * Wild-battle escape.
 * Gen 1/2 (pokered/pokecrystal TryRunningFromBattle): escape if player Speed ≥ enemy Speed;
 *   else B = (enemySpeed / 4) % 256, escape if B == 0; A = playerSpeed·32/B + 30·attempts;
 *   escape if A > 255 or rand(256) < A. The `% 256` is a bug (a fast enemy can wrap B to 0, a
 *   free escape); it applies with the faithfulBugsGen1 or faithfulBugsGen2 battle feature.
 * Gen 3+ (pokeemerald TryRunFromBattle): Smoke Ball / Run Away always escape; escape if
 *   player Speed ≥ enemy Speed; else odds = playerSpeed·128/enemySpeed + 30·attempts,
 *   escape if odds > Random() & 0xFF.
 *
 * `attempts` is the number of earlier failed attempts this battle.
 * @param {{playerSpeed:number, enemySpeed:number, attempts?:number, ability?:string, holdEffect?:string}} p
 * @param {{int:function(number):number}} rng
 * @param {number|object} [generation=3]
 * @returns {boolean}
 */
export function rollEscape(p, rng, generation = 3) {
  const gen = genNumber(generation);
  const attempts = p.attempts ?? 0;
  // Held items and abilities exist only with the heldItems / abilities battle features on.
  if (is(p.holdEffect, 'CAN_ALWAYS_RUN') || is(p.holdEffect, 'SMOKE_BALL') || is(p.ability, 'RUN_AWAY')) return true;
  if (p.playerSpeed >= p.enemySpeed) return true;
  if (gen <= 2) {
    const wrap = feature(generation, 'faithfulBugsGen1') || feature(generation, 'faithfulBugsGen2');
    const b = wrap ? idiv(p.enemySpeed, 4) % 256 : idiv(p.enemySpeed, 4);
    if (b === 0) return true;
    const a = idiv(p.playerSpeed * 32, b) + 30 * attempts;
    if (a > 255) return true;
    return rng.int(256) < a;
  }
  const odds = idiv(p.playerSpeed * 128, p.enemySpeed) + 30 * attempts;
  return odds > rng.int(256);
}
