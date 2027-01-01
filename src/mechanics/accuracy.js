import { ACCURACY_STAGE_RATIOS, STAT_STAGE_RATIOS_GEN1_2, clampStage } from './statStages.js';
import { genNumber, idiv, is, normalizeKey } from './util.js';
import { isPhysicalMove } from './moveKind.js';
import { feature } from './features.js';
import { abilitySet, readStage, targetAbilities } from './abilityDamage.js';
import { isIcy, isRainy, isSunny, weatherFor, FOG_ACCURACY } from '../weather.js';

/**
 * Accuracy check.
 *
 * Gen 1 (pokered CalcHitChance/MoveHitTest): accuracy on a 0–255 scale (`x percent`
 *   = x*255/100), multiplied by the *stat* table at the accuracy stage, then at the
 *   negated evasion stage (each step min 1), capped at 255. Hit if rand(256) < acc —
 *   so even 100% moves miss 1/256 (the faithfulBugsGen1 battle feature; off, 255 always hits).
 * Gen 2 (pokecrystal BattleCommand_CheckHit): same steps with the accuracy table; with
 *   Foresight and evasion ≥ accuracy the stages are skipped entirely (the faithfulBugsGen2 battle
 *   feature; off, Foresight just ignores the evasion stage); Bright Powder
 *   subtracts its raw param (20 out of 256, not a percentage) afterwards; an accuracy of exactly 255 always hits.
 * Thunder in rain (pokecrystal BattleCommand_CheckHit .ThunderRain, pokeemerald
 *   AccuracyCalcHelper) never misses: no stages, no roll, no rng call. The engine passes no
 *   weather while Cloud Nine / Air Lock suppress it.
 * Gen 3+ (pokeemerald Cmd_accuracycheck): stage index = acc + 6 − eva (Foresight: acc
 *   only), clamped 0..12; Thunder (and Hurricane) in sun is 50%; Compound Eyes ×1.3, Sand Veil in
 *   sandstorm ×0.8, Hustle on physical moves ×0.8, Bright Powder / Lax Incense
 *   ×(100−param)/100. Hit if Random()%100 + 1 ≤ calc.
 * Later weather: Hurricane (Gen 5) never misses in rain like Thunder; with the useModernBlizzard battle feature
 *   (Gen 4+) Blizzard never misses in hail or snow; fog ×7/10 and light fog
 *   ×9/10 (weather.js FOG_ACCURACY; pokeplatinum's fog is ×6/10), after Sand Veil / Snow Cloak, and in Gen 1/2 too.
 *   Heavy rain counts as rain and extremely harsh sunlight as sun. The attacker's weather decides Thunder,
 *   Hurricane and Blizzard: a Utility Umbrella holder's Thunder neither always hits in rain nor drops in sun.
 * Gen 4 / 5 abilities (always on; Gen 1/2 have no abilities): No Guard on either side never misses;
 *   Wonder Skin makes a status move's accuracy 50 before the stages; Simple / Unaware change the stages
 *   read; Snow Cloak in hail or snow ×0.8, Tangled Feet while confused ×0.5, Victory Star (holder or ally) ×1.1.
 *   A Mold Breaker attacker ignores the target's Sand Veil, Snow Cloak, Tangled Feet and Wonder Skin.
 *
 * Engine-level checks (semi-invulnerable, Lock-On, X Accuracy,
 * always-hit effects, OHKO level rules, Protect) happen before this.
 */

/**
 * @typedef {object} AccuracyParams
 * @property {number|null} accuracy     - Move accuracy in percent; 0/null = never misses
 * @property {number}  [accStage]       - Attacker accuracy stage
 * @property {number}  [evaStage]       - Defender evasion stage
 * @property {boolean} [foresight]      - Defender identified (Foresight / Odor Sleuth)
 * @property {string}  [moveType]
 * @property {string}  [moveCategory] - Hustle with the physicalSpecialSplit battle feature
 * @property {string}  [moveEffect]     - Decomp effect name ('THUNDER': never misses in rain; 50% in sun, Gen 3+)
 * @property {number}  [moveId]         - Hurricane (rain / sun like Thunder) and Blizzard (icy weather) by id
 * @property {string}  [weather]        - Effective weather (null when suppressed): a data WEATHER key
 * @property {string}  [attackerHoldEffect] - Utility Umbrella: the attacker's moves ignore sun and rain
 * @property {string|string[]}  [attackerAbility]
 * @property {string|string[]}  [defenderAbility]
 * @property {string[]} [attackerAllyAbilities] - Victory Star on an ally
 * @property {boolean} [defenderConfused] - Tangled Feet
 * @property {string}  [defenderHoldEffect] - 'BRIGHTPOWDER' (Gen 2) / 'EVASION_UP' (Gen 3)
 * @property {number}  [defenderHoldParam]  - Item param: Gen 2 Bright Powder 20 on the 0–255 scale; Gen 3 percent (10)
 */

const toByte = pct => idiv(pct * 255, 100);

/** Move ids the weather changes the accuracy of. */
const BLIZZARD = 59;
const HURRICANE = 542;

/** Thunder or Hurricane: never miss in rain, 50% in sun. */
const thunderLike = p => is(p.moveEffect, 'THUNDER') || p.moveId === HURRICANE;

function scale255(acc, ratios, accStage, evaStage) {
  for (const stage of [accStage, -evaStage]) {
    const [num, den] = ratios[clampStage(stage) + 6];
    acc = idiv(acc * num, den);
    if (acc === 0) acc = 1;
  }
  return Math.min(acc, 255);
}

/** BrightPowder, by hold effect (`BRIGHTPOWDER`) or item id (`bright_powder`). */
const brightPowder = held => is(held, 'BRIGHTPOWDER') || is(held, 'BRIGHT_POWDER');

/**
 * The hit chance for a move.
 * @param {AccuracyParams} p
 * @param {number|object} [generation=3]
 * @returns {{alwaysHit:boolean, threshold:number, outOf:number}} hit if rng.int(outOf) < threshold
 */
export function getHitChance(p, generation = 3) {
  const gen = genNumber(generation);
  if (!p.accuracy) return { alwaysHit: true, threshold: 1, outOf: 1 };
  const atkWeather = weatherFor(p.weather, p.attackerHoldEffect);
  if (isRainy(atkWeather) && thunderLike(p)) return { alwaysHit: true, threshold: 1, outOf: 1 };
  if (isIcy(atkWeather) && p.moveId === BLIZZARD && feature(generation, 'useModernBlizzard')) {
    return { alwaysHit: true, threshold: 1, outOf: 1 };
  }
  const accStage = p.accStage ?? 0;
  const evaStage = p.evaStage ?? 0;
  const fog = acc => idiv(acc * (FOG_ACCURACY[normalizeKey(p.weather)] ?? 100), 100);

  if (gen === 1) {
    const acc = fog(scale255(toByte(p.accuracy), STAT_STAGE_RATIOS_GEN1_2, accStage, evaStage));
    return { alwaysHit: acc >= 255 && !feature(generation, 'faithfulBugsGen1'), threshold: acc, outOf: 256 };
  }

  if (gen === 2) {
    let acc = toByte(p.accuracy);
    if (!p.foresight) acc = scale255(acc, ACCURACY_STAGE_RATIOS, accStage, evaStage);
    else if (!feature(generation, 'faithfulBugsGen2')) acc = scale255(acc, ACCURACY_STAGE_RATIOS, accStage, 0);
    else if (evaStage < accStage) acc = scale255(acc, ACCURACY_STAGE_RATIOS, accStage, evaStage);
    if (brightPowder(p.defenderHoldEffect)) acc = Math.max(0, acc - (p.defenderHoldParam ?? 20));
    acc = fog(acc);
    return { alwaysHit: acc === 255, threshold: acc, outOf: 256 };
  }

  const atkAbility = abilitySet(p.attackerAbility);
  const defAbility = targetAbilities(atkAbility, abilitySet(p.defenderAbility));
  if (atkAbility.has('NO_GUARD') || abilitySet(p.defenderAbility).has('NO_GUARD')) return { alwaysHit: true, threshold: 1, outOf: 1 };
  const acc = readStage(accStage, atkAbility, defAbility, generation);
  const eva = readStage(evaStage, defAbility, atkAbility, generation);
  const buff = Math.max(0, Math.min(12, p.foresight ? acc + 6 : acc + 6 - eva));
  let moveAcc = p.accuracy;
  if (isSunny(atkWeather) && thunderLike(p)) moveAcc = 50;
  if (defAbility.has('WONDER_SKIN') && p.moveCategory === 'STATUS' && moveAcc > 50) moveAcc = 50;
  const [num, den] = ACCURACY_STAGE_RATIOS[buff];
  let calc = idiv(num * moveAcc, den);
  if (atkAbility.has('COMPOUND_EYES')) calc = idiv(calc * 130, 100);
  if (atkAbility.has('VICTORY_STAR') || abilitySet(p.attackerAllyAbilities).has('VICTORY_STAR')) calc = idiv(calc * 110, 100);
  if (is(p.weather, 'SANDSTORM') && defAbility.has('SAND_VEIL')) calc = idiv(calc * 80, 100);
  if (isIcy(p.weather) && defAbility.has('SNOW_CLOAK')) calc = idiv(calc * 80, 100);
  calc = fog(calc);
  if (p.defenderConfused && defAbility.has('TANGLED_FEET')) calc = idiv(calc * 50, 100);
  // Hustle cuts physical moves: by type, or by category with the physicalSpecialSplit battle feature.
  const physical = isPhysicalMove(p.moveCategory, p.moveType, generation);
  if (atkAbility.has('HUSTLE') && physical) calc = idiv(calc * 80, 100);
  if (is(p.defenderHoldEffect, 'EVASION_UP') || brightPowder(p.defenderHoldEffect)) {
    calc = idiv(calc * (100 - (p.defenderHoldParam ?? 10)), 100);
  }
  return { alwaysHit: false, threshold: calc, outOf: 100 };
}

/**
 * Roll the accuracy check. Gen 1/2/3 always consume one rng call unless the move
 * never misses (matching the games).
 * @param {AccuracyParams} p
 * @param {{int:function(number):number}} rng
 * @param {number|object} [generation=3]
 * @returns {boolean} true = hit
 */
export function rollHit(p, rng, generation = 3) {
  const { alwaysHit, threshold, outOf } = getHitChance(p, generation);
  if (alwaysHit) return true;
  return rng.int(outOf) < threshold;
}
