import { applyStatStage } from '../../mechanics/statStages.js';
import { getTypeMultipliers } from '../../mechanics/typeMultipliers.js';
import { critMultiplier } from '../../mechanics/crit.js';
import { applyBadgeBoost, spDefenseBadgeCount } from '../../mechanics/badges.js';
import { feature } from '../../mechanics/features.js';
import { isPhysicalMove } from '../../mechanics/moveKind.js';
import { genNumber, hasStatus, idiv, is, isExplosionEffect, normalizeKey } from '../../mechanics/util.js';
import {
  abilitySet, targetAbilities, readStage, abilityPowerMods, abilityAttackMods, abilityDefenseMods,
  abilityFinalMods, applyMods,
} from '../../mechanics/abilityDamage.js';
import { STELLAR, teraStabMod } from '../../mechanics/tera.js';
import { isLowLight, isRainy, isSunny, mapWeatherDamageMod, weatherFor, WEATHER } from '../../weather.js';

// ═══ Per-generation damage (decomp-exact) ═══════════════════════════════════
// calcMoveDamage(input, generation) is the entry point for new code (the battle engine).

const STRUGGLE = 165;
const SOLAR_BEAM = 76;
const SOLAR_BLADE = 669;

/** Solar Beam or Solar Blade: halved in low light. */
const isSolarMove = input => input.moveId === SOLAR_BEAM || input.moveId === SOLAR_BLADE || is(input.moveEffect, 'SOLARBEAM');

/**
 * The sun / rain multiplier (num, den) on a Fire or Water move, [1, 1] for none. Extremely harsh sunlight counts as
 * sun and heavy rain as rain; a defender holding a Utility Umbrella takes no weather change (pokeemerald-expansion
 * GetWeatherDamageModifier).
 */
function sunRainMod(weather, type, defenderHoldEffect) {
  if (normalizeKey(defenderHoldEffect) === 'UTILITY_UMBRELLA') return [1, 1];
  if (isSunny(weather)) return type === 'FIRE' ? [3, 2] : type === 'WATER' ? [1, 2] : [1, 1];
  if (isRainy(weather)) return type === 'WATER' ? [3, 2] : type === 'FIRE' ? [1, 2] : [1, 1];
  return [1, 1];
}

/**
 * The type multipliers with strong winds applied, and whether strong winds changed them (the engine's
 * "The mysterious strong winds weakened the attack!").
 */
function weatherTypeMultipliers(type, defenderTypes, generation, weather, foresight) {
  const strongWinds = normalizeKey(weather) === WEATHER.STRONG_WINDS;
  const multipliers = getTypeMultipliers(type, defenderTypes, generation, { foresight, strongWinds });
  const weakenedByWinds = strongWinds
    && getTypeMultipliers(type, defenderTypes, generation, { foresight }).length !== multipliers.length;
  return { multipliers, weakenedByWinds };
}

/**
 * @typedef {object} DamageSide
 * @property {{attack?:number, defense?:number, spAttack?:number, spDefense?:number, special?:number}} stats
 *   Unmodified stats (no stages, no burn). Gen 1 uses `special` (falls back to spAttack/spDefense).
 * @property {{attack?:number, defense?:number, spAttack?:number, spDefense?:number, special?:number}} [stages]
 * @property {string[]} types
 * @property {string[]} [baseTypes]  - Terastallized: its types from before (mechanics/tera.js teraStabMod)
 * @property {string}  [teraType]     - The type it Terastallized into ('STELLAR' too), or none
 * @property {boolean} [stellarBoost] - Stellar: the move's type hasn't had its one-time boost yet
 * @property {string}  [ability]
 * @property {string}  [holdEffect]   - Item hold-effect key: 'CHOICE_BAND', 'FIRE_POWER', 'LIGHT_BALL' …
 * @property {number}  [holdParam]    - Item param (type boosters: 10, Sea Incense: 5; both 20 from Gen 4 …)
 * @property {string}  [species]      - Species name (Light Ball, Thick Club, Metal Powder, Soul Dew, Deep Sea items)
 * @property {string}  [status]       - Non-volatile status
 * @property {number}  [hp]
 * @property {number}  [maxHp]
 * @property {boolean} [flashFire]    - Flash Fire boost active (Gen 3)
 * @property {boolean} [charged]      - Charge active (Gen 3)
 * @property {boolean} [helpingHand]  - Helped this turn (Gen 3)
 * @property {boolean} [plusMinus]    - Plus/Minus partner condition met (Gen 3)
 * @property {boolean} [foresight]    - Defender identified (Foresight / Odor Sleuth)
 * @property {boolean} [grounded]     - Gen 4+: stands on the ground (mechanics/grounded.js): terrains, and Ground moves
 *   hit a Flying type or Levitate that something grounds
 * @property {boolean} [airborne]     - Gen 4+ defender: off the ground by Magnet Rise, Telekinesis or an Air Balloon
 * @property {boolean} [miracleEye]   - Gen 4+ defender: Psychic moves hit its Dark type
 * @property {boolean} [tarShot]      - Gen 8+ defender: Fire moves do double
 * @property {string}  [gender]       - 'MALE' | 'FEMALE' | 'GENDERLESS' (Rivalry)
 * @property {string[]} [allyAbilities] - Abilities of the side's other active battlers (Flower Gift, Friend Guard)
 * @property {boolean} [slowStart]    - Slow Start's five turns are running
 * @property {{attack?:number, defense?:number, spAttack?:number, spDefense?:number}} [badgeBoost] - Badge boost counts
 *   (player side; mechanics/badges.js). Applied with the badgeBoosts battle feature's formula: Gen 1/2 on the
 *   staged stat (not on a crit that ignores stages), Gen 3+ on the raw stat
 */

/**
 * @typedef {object} DamageInput
 * @property {number}  level         - Attacker level
 * @property {number}  power         - Move power after any power overrides (Magnitude, Return …)
 * @property {string}  moveType      - Move type after overrides (Hidden Power, Weather Ball …)
 * @property {string}  [moveEffect]  - Decomp effect name for this gen
 * @property {number}  [moveId]
 * @property {string}  [category]    - 'PHYSICAL' | 'SPECIAL' (Gen 4+; Gen 1–3 decide by type)
 * @property {boolean} [isCrit]
 * @property {number}  [randomRoll]  - Gen 1/2: 217..255; Gen 3+: 0..15 (×(100−roll)/100). Omit for max damage.
 * @property {boolean} [spread]      - Move hits both foes (Gen 3 MOVE_TARGET_BOTH)
 * @property {number}  [dmgMultiplier] - Gen 3 extra multiplier (Pursuit on switch-out ×2 etc.)
 * @property {number}  [rageMultiplier] - Gen 2 Rage: ×(rage counter + 1) before the random factor (cap 0xFFFF)
 * @property {boolean} [typeless]    - Gen 2/3 Future Sight / Doom Desire: stop after the base damage
 *   (no crit, weather (Gen 2), STAB, type or random; Gen 3 keeps Helping Hand). The random
 *   factor is applied when the attack lands (`applyDamageRandom`).
 * @property {boolean} [punch]       - The move has the PUNCH flag (Iron Fist)
 * @property {object}  [mods]        - Gen 4+: what this move changes in the formula, from its attrs (`calcMods`):
 *   `physical` (forces the side), `attackStat` / `defenseStat` (stat keys), `targetAttack` (Foul Play),
 *   `ignoreDefenseStages`, `ignoreAbility`, `extraType`, `superEffectiveOn`, `hitsAirborne`, `sunBoosts` (Hydro
 *   Steam: sun raises it instead of weakening it), `superEffectiveBoost` (×4/3 when super effective)
 * @property {boolean} [recoil]      - The move has recoil (Reckless; recoil effects are also read from moveEffect)
 * @property {boolean} [sheerForce]  - The move has a secondary effect Sheer Force removes (effectChance > 0)
 * @property {boolean} [lastToMove]  - The attacker moves last this turn (Analytic)
 * @property {DamageSide} attacker
 * @property {DamageSide} defender
 * @property {object}  [field]
 * @property {string}  [field.weather]      - Effective weather (null when suppressed): a data WEATHER key. Extremely
 *   harsh sunlight counts as sun, heavy rain as rain; strong winds take a ×2 off the Flying type
 * @property {boolean} [field.reflect]      - Reflect on the defender's side
 * @property {boolean} [field.lightScreen]
 * @property {boolean} [field.doubles] - More than one battler per side can be out (doubles, triples, horde …)
 * @property {number}  [field.defendersAlive] - Battlers alive on the defender's side (spread and screen cuts apply at 2+)
 * @property {boolean} [field.auroraVeil]   - Aurora Veil on the defender's side
 * @property {string}  [field.terrain]      - FIELD_CONDITION terrain key
 * @property {boolean} [field.wonderRoom]
 * @property {boolean} [field.mudSport]
 * @property {boolean} [field.waterSport]
 */

/**
 * @typedef {object} DamageResult
 * @property {number}   damage
 * @property {number}   effectiveness - Product of type multipliers (0, 0.25 … 4)
 * @property {number[]} multipliers   - Type rows applied (×10)
 * @property {boolean}  immune        - Type immunity or an ability immunity (Levitate, Wonder Guard)
 * @property {string|null} immuneBy   - 'TYPE' | 'LEVITATE' | 'WONDER_GUARD' | null
 * @property {boolean}  missed        - Gen 1: damage became 0 during type application (counts as a miss)
 * @property {boolean}  stab
 * @property {boolean}  [weakenedByWinds] - Strong winds took a ×2 off the Flying type
 */

/** A stat with its side's badge boosts (mechanics/badges.js). */
function badge(side, key, value, generation) {
  return applyBadgeBoost(value, side.badgeBoost?.[key], generation);
}

/** @returns {DamageResult} */
function result(fields) {
  return { damage: 0, effectiveness: 1, multipliers: [], immune: false, immuneBy: null, missed: false, stab: false, ...fields };
}

const product = mults => mults.reduce((a, m) => a * (m / 10), 1);

const stage = (side, key) => side.stages?.[key] ?? 0;

/** Physical by the move's category (physicalSpecialSplit battle feature) or by its type. */
const isPhysical = (input, generation) => isPhysicalMove(input.category, input.moveType, generation);

/** Gen 1–2 have no abilities: STAB is ×1.5 (Terastallization aside). */
const NO_ABILITIES = new Set();

/** Gen 1/2 random roll: pokered/pokecrystal reject bytes (rotated right) below 217. */
export function rollDamageVariationGen12(rng) {
  for (;;) {
    const a = rng.int(256);
    const r = ((a >> 1) | ((a & 1) << 7)) & 0xff;
    if (r >= 217) return r;
  }
}

/**
 * Generation 1 damage (pokered GetDamageVarsFor*Attack, CalculateDamage,
 * AdjustDamageForMoveType, RandomizeDamage).
 *
 * - Physical uses Attack/Defense; special uses the single Special stat.
 * - Non-crit: staged stats (cap 999), burn halves Attack, Reflect/Light Screen double defense.
 * - Crit: unmodified stats (ignores stages, burn and screens) and doubled level.
 * - If either stat > 255 both are divided by 4 (and truncated to a byte).
 * - Self-Destruct/Explosion halve defense.
 * - ((2L/5+2)·P·A/D)/50, capped at 997, +2; then STAB ×1.5; type rows in table order
 *   (dmg·m/10). If a row leaves 0 damage the move misses.
 * - Random 217..255 /255 when damage ≥ 2.
 *
 * @param {DamageInput} input
 * @returns {DamageResult}
 */
export function calcDamageGen1(input, generation = 1) {
  const { attacker: atkSide, defender: defSide, field = {}, power, moveType } = input;
  if (!power) return result({});
  const physical = isPhysical(input, generation);
  const special = s => s.stats.special ?? (s === atkSide ? s.stats.spAttack : s.stats.spDefense);
  const specialStage = s => s.stages?.special ?? (s === atkSide ? stage(s, 'spAttack') : stage(s, 'spDefense'));

  let atk;
  let def;
  if (input.isCrit) {
    atk = physical ? atkSide.stats.attack : special(atkSide);
    def = physical ? defSide.stats.defense : special(defSide);
  } else if (physical) {
    atk = badge(atkSide, 'attack', applyStatStage(atkSide.stats.attack, stage(atkSide, 'attack'), 1), generation);
    if (hasStatus(atkSide.status, 'BURN')) atk = Math.max(1, atk >> 1);
    def = badge(defSide, 'defense', applyStatStage(defSide.stats.defense, stage(defSide, 'defense'), 1), generation);
    if (field.reflect) def *= 2;
  } else {
    atk = badge(atkSide, 'spAttack', applyStatStage(special(atkSide), specialStage(atkSide), 1), generation);
    def = badge(defSide, 'spDefense', applyStatStage(special(defSide), specialStage(defSide), 1), generation);
    if (field.lightScreen) def *= 2;
  }

  if (atk > 255 || def > 255) {
    // The byte wrap (Reflect past 1023 Defense wraps to a tiny value) is the faithfulBugsGen1 battle feature.
    const byte = feature(generation, 'faithfulBugsGen1') ? v => v & 0xff : v => Math.min(255, v);
    def = byte(def >> 2);
    atk = byte(atk >> 2);
  }
  if (atk === 0) atk = 1;
  if (def === 0) def = 1; // the game divides by zero and freezes here
  if (isExplosionEffect(input.moveEffect)) def = Math.max(1, def >> 1);

  // A crit doubles the level (×1.5 with the useModernCritMultiplier battle feature).
  const level = !input.isCrit ? input.level : critMultiplier(generation) === 2 ? input.level * 2 : idiv(input.level * 3, 2);
  let dmg = idiv(idiv((idiv(level * 2, 5) + 2) * power * atk, def), 50);
  dmg = Math.min(dmg, 997) + 2;
  // Gen 1 has no weather of its own; a map's works as in Gen 2.
  if (!input.typeless && input.moveId !== STRUGGLE) {
    dmg = Math.max(1, applyMods(dmg, [sunRainMod(field.weather, normalizeKey(moveType), defSide.holdEffect)], idiv));
  }

  const stabBy = teraStabMod(atkSide, moveType, NO_ABILITIES);
  const stab = stabBy !== null;
  if (stab) dmg = applyMods(dmg, [stabBy], idiv);

  const { multipliers, weakenedByWinds } = weatherTypeMultipliers(moveType, defSide.types, generation, field.weather);
  let missed = false;
  for (const m of multipliers) {
    dmg = idiv(dmg * m, 10);
    if (dmg === 0) missed = true;
  }
  const effectiveness = product(multipliers);
  if (missed) return result({ effectiveness, multipliers, stab, missed, immune: effectiveness === 0, immuneBy: effectiveness === 0 ? 'TYPE' : null });

  if (dmg >= 2) dmg = idiv(dmg * (input.randomRoll ?? 255), 255);
  return result({ damage: dmg, effectiveness, multipliers, stab, weakenedByWinds });
}

/**
 * Generation 2 damage (pokecrystal PlayerAttackDamage, TruncateHL_BC,
 * BattleCommand_DamageCalc, BattleCommand_Stab, DoWeatherModifiers,
 * BattleCommand_DamageVariation).
 *
 * - Boosted stats: staged (cap 999), burn halves Attack, Reflect/Light Screen double defense.
 * - Crit: if the defender's defense stage ≥ the attacker's attack stage, use unmodified
 *   stats (ignores stages, burn and screens); otherwise keep the boosted stats.
 * - Thick Club ×2 Atk (Cubone/Marowak), Light Ball ×2 SpAtk (Pikachu).
 * - While either stat > 255, both are divided by 4 (min 1).
 * - Metal Powder ×1.5 defense (Ditto). Self-Destruct/Explosion halve defense.
 * - ((2L/5+2)·P·A/D)/50; type-boost item ×(100+param)/100; crit ×2; cap 997; +2.
 * - Struggle skips the rest. Weather: rain Water ×1.5 / Fire ×0.5, sun the reverse,
 *   else rain halves Solar Beam (one modifier at most, min 1). STAB ×1.5. Type rows
 *   in table order (dmg·m/10, min 1 unless immune).
 * - Rage ×(counter + 1), capped at 0xFFFF (pokecrystal BattleCommand_RageDamage).
 * - Random 217..255 /255 when damage ≥ 2.
 *
 * Badge stat boosts (player only, ×9/8 on the staged stat, before burn; not on a crit that uses the
 * unmodified stats), with the Glacier Badge Sp. Def bug under faithfulBugsGen2 (mechanics/badges.js).
 *
 * @param {DamageInput} input
 * @returns {DamageResult}
 */
export function calcDamageGen2(input, generation = 2) {
  const { attacker: atkSide, defender: defSide, field = {}, power, moveType } = input;
  if (!power) return result({});
  const physical = isPhysical(input, generation);
  const [aKey, dKey] = physical ? ['attack', 'defense'] : ['spAttack', 'spDefense'];

  let atk;
  let def;
  if (input.isCrit && stage(defSide, dKey) >= stage(atkSide, aKey)) {
    atk = atkSide.stats[aKey];
    def = defSide.stats[dKey];
  } else {
    // Badge boosts sit on the staged stats, before burn (pokecrystal CalcPlayerStats).
    atk = badge(atkSide, aKey, applyStatStage(atkSide.stats[aKey], stage(atkSide, aKey), 2), generation);
    if (physical && hasStatus(atkSide.status, 'BURN')) atk = Math.max(1, atk >> 1);
    def = applyStatStage(defSide.stats[dKey], stage(defSide, dKey), 2);
    if (physical) def = badge(defSide, dKey, def, generation);
    else {
      const stagedSpAtk = defSide.stats.spAttack === undefined ? 0 : applyStatStage(defSide.stats.spAttack, stage(defSide, 'spAttack'), 2);
      def = applyBadgeBoost(def, spDefenseBadgeCount(defSide.badgeBoost, stagedSpAtk, generation), generation);
    }
    if (physical ? field.reflect : field.lightScreen) def *= 2;
  }
  if (physical && is(atkSide.holdEffect, 'THICK_CLUB') && (is(atkSide.species, 'CUBONE') || is(atkSide.species, 'MAROWAK'))) atk *= 2;
  if (!physical && is(atkSide.holdEffect, 'LIGHT_BALL') && is(atkSide.species, 'PIKACHU')) atk *= 2;

  while (atk > 255 || def > 255) {
    def = Math.max(1, def >> 2);
    atk = Math.max(1, atk >> 2);
  }
  if (is(defSide.holdEffect, 'METAL_POWDER') && is(defSide.species, 'DITTO')) def += def >> 1;
  if (isExplosionEffect(input.moveEffect)) def = Math.max(1, def >> 1);
  if (def === 0) def = 1;

  let dmg = idiv(idiv((idiv(input.level * 2, 5) + 2) * power * atk, def), 50);
  if (normalizeKey(atkSide.holdEffect) === `${normalizeKey(moveType)}_POWER`) {
    dmg = idiv(dmg * (100 + (atkSide.holdParam ?? 10)), 100);
  }
  if (input.isCrit && !input.typeless) dmg = critMultiplier(generation) === 2 ? dmg * 2 : idiv(dmg * 15, 10);
  dmg = Math.min(dmg, 997) + 2;

  // pokecrystal FutureSight: damagestats + damagecalc only (weather lives in BattleCommand_Stab).
  if (input.typeless) return result({ damage: dmg });
  if (input.moveId === STRUGGLE) return result({ damage: dmg });

  const weather = field.weather;
  const type = normalizeKey(moveType);
  let weatherMod = 0;
  if (isRainy(weather)) weatherMod = type === 'WATER' ? 15 : type === 'FIRE' ? 5 : 0;
  if (isSunny(weather)) weatherMod = type === 'FIRE' ? 15 : type === 'WATER' ? 5 : 0;
  if (!weatherMod && isRainy(weather) && (input.moveId === SOLAR_BEAM || is(input.moveEffect, 'SOLARBEAM'))) weatherMod = 5;
  if (weatherMod) dmg = Math.max(1, idiv(dmg * weatherMod, 10));

  const stabBy = teraStabMod(atkSide, moveType, NO_ABILITIES);
  const stab = stabBy !== null;
  if (stab) dmg = applyMods(dmg, [stabBy], idiv);

  const { multipliers, weakenedByWinds } = weatherTypeMultipliers(moveType, defSide.types, generation, field.weather, defSide.foresight);
  for (const m of multipliers) {
    dmg = m === 0 ? 0 : Math.max(dmg === 0 ? 0 : 1, idiv(dmg * m, 10));
  }
  const effectiveness = product(multipliers);
  if (effectiveness === 0) return result({ effectiveness, multipliers, stab, immune: true, immuneBy: 'TYPE' });

  if (input.rageMultiplier > 1) dmg = Math.min(0xFFFF, dmg * input.rageMultiplier);
  if (dmg >= 2) dmg = idiv(dmg * (input.randomRoll ?? 255), 255);
  return result({ damage: dmg, effectiveness, multipliers, stab, weakenedByWinds });
}

const PINCH_ABILITY_TYPE = { OVERGROW: 'GRASS', BLAZE: 'FIRE', TORRENT: 'WATER', SWARM: 'BUG' };


/**
 * Generation 3 damage, following pokeemerald exactly:
 * CalculateBaseDamage (src/pokemon.c) → Cmd_damagecalc → Cmd_typecalc →
 * Cmd_adjustnormaldamage (ApplyRandomDmgMultiplier).
 *
 * Stat modifiers, in order: Huge/Pure Power, badges, type-boost item, Choice Band,
 * Soul Dew, Deep Sea Tooth/Scale, Light Ball, Metal Powder, Thick Club, Thick Fat,
 * Hustle, Plus/Minus, Guts, Marvel Scale, Mud/Water Sport, Overgrow/Blaze/Torrent/Swarm,
 * Explosion. Crits ignore the attacker's negative stages, the defender's positive
 * stages and screens. Physical: burn /2 (not Guts), Reflect /2 (2/3 in doubles with two
 * defenders), spread /2, min 1. Special: same with Light Screen, then weather and Flash
 * Fire. +2. Then ×crit ×dmgMultiplier, Charge, Helping Hand; STAB, Levitate, type rows,
 * Wonder Guard; random ×(100 − r)/100, r in 0..15.
 *
 * Battle features (a withFeatures `generation`): physicalSpecialSplit picks the side by
 * `input.category`, useModernSpreadMultiplier ×0.75 replaces the /2, useModernCritMultiplier ×1.5 the ×2, and
 * typeChart the type rows.
 *
 * Gen 4 / 5 abilities (mechanics/abilityDamage.js) sit at the matching steps, each fraction with idiv:
 * base power beside the pinch abilities, the attacking / defending stat after Marvel Scale, stages read
 * through Simple / Unaware, Adaptability's STAB ×2, Scrappy as Foresight, and the final multipliers
 * after Wonder Guard. A Mold Breaker attacker ignores the target's ignorable abilities throughout.
 *
 * @param {DamageInput} input
 * @param {number|object} [generation=3]
 * @returns {DamageResult}
 */
export function calcDamageGen3(input, generation = 3) {
  const { attacker: A, defender: D, field = {}, moveType } = input;
  let power = input.power;
  if (!power) return result({});
  const type = normalizeKey(moveType);
  const physical = isPhysical(input, generation);
  // A battler's ability may be a list: its ability and its PokeRogue passive.
  const aAbility = abilitySet(A.ability);
  const dAbility = targetAbilities(aAbility, abilitySet(D.ability));
  const view = { a: aAbility, d: dAbility, type, physical, input };
  const aItem = normalizeKey(A.holdEffect);
  const dItem = normalizeKey(D.holdEffect);
  const species = s => normalizeKey(s.species);

  let attack = A.stats.attack;
  let defense = D.stats.defense;
  let spAttack = A.stats.spAttack;
  let spDefense = D.stats.spDefense;

  if (aAbility.has('HUGE_POWER') || aAbility.has('PURE_POWER')) attack *= 2;
  attack = applyBadgeBoost(attack, A.badgeBoost?.attack, generation);
  defense = applyBadgeBoost(defense, D.badgeBoost?.defense, generation);
  spAttack = applyBadgeBoost(spAttack, A.badgeBoost?.spAttack, generation);
  spDefense = applyBadgeBoost(spDefense, D.badgeBoost?.spDefense, generation);
  if (aItem === `${type}_POWER`) {
    const p = A.holdParam ?? 10;
    if (physical) attack = idiv(attack * (p + 100), 100);
    else spAttack = idiv(spAttack * (p + 100), 100);
  }
  if (aItem === 'CHOICE_BAND') attack = idiv(150 * attack, 100);
  if (aItem === 'SOUL_DEW' && ['LATIAS', 'LATIOS'].includes(species(A))) spAttack = idiv(150 * spAttack, 100);
  if (dItem === 'SOUL_DEW' && ['LATIAS', 'LATIOS'].includes(species(D))) spDefense = idiv(150 * spDefense, 100);
  if (aItem === 'DEEP_SEA_TOOTH' && species(A) === 'CLAMPERL') spAttack *= 2;
  if (dItem === 'DEEP_SEA_SCALE' && species(D) === 'CLAMPERL') spDefense *= 2;
  if (aItem === 'LIGHT_BALL' && species(A) === 'PIKACHU') spAttack *= 2;
  if (dItem === 'METAL_POWDER' && species(D) === 'DITTO') defense *= 2;
  if (aItem === 'THICK_CLUB' && ['CUBONE', 'MAROWAK'].includes(species(A))) attack *= 2;
  if (dAbility.has('THICK_FAT') && (type === 'FIRE' || type === 'ICE')) spAttack = idiv(spAttack, 2);
  if (aAbility.has('HUSTLE')) attack = idiv(150 * attack, 100);
  if ((aAbility.has('PLUS') || aAbility.has('MINUS')) && A.plusMinus) spAttack = idiv(150 * spAttack, 100);
  if (aAbility.has('GUTS') && hasStatus(A.status)) attack = idiv(150 * attack, 100);
  if (dAbility.has('MARVEL_SCALE') && hasStatus(D.status)) defense = idiv(150 * defense, 100);
  if (type === 'ELECTRIC' && field.mudSport) power = idiv(power, 2);
  if (type === 'FIRE' && field.waterSport) power = idiv(power, 2);
  if ([...aAbility].some(a => PINCH_ABILITY_TYPE[a] === type) && A.hp <= idiv(A.maxHp, 3)) power = idiv(150 * power, 100);
  power = Math.max(1, applyMods(power, abilityPowerMods(view), idiv));
  if (physical) attack = applyMods(attack, abilityAttackMods(view), idiv);
  else spAttack = applyMods(spAttack, abilityAttackMods(view), idiv);
  if (!physical) spDefense = applyMods(spDefense, abilityDefenseMods(view), idiv);
  if (!physical && sandSpDefBoost(field.weather, D, generation)) spDefense = idiv(150 * spDefense, 100);
  if (isExplosionEffect(input.moveEffect)) defense = idiv(defense, 2);

  const crit = !!input.isCrit;
  const spreadCut = field.doubles && input.spread && field.defendersAlive >= 2;
  const spread = d => (feature(generation, 'useModernSpreadMultiplier') ? idiv(d * 3, 4) : idiv(d, 2));
  const levelFactor = idiv(2 * input.level, 5) + 2;
  let dmg = 0;

  const aStage = key => readStage(stage(A, key), aAbility, dAbility, generation);
  const dStage = key => readStage(stage(D, key), dAbility, aAbility, generation);
  const offense = (stat, key) => (crit && aStage(key) <= 0 ? stat : applyStatStage(stat, aStage(key), 3));
  const defenseStat = (stat, key) => (crit && dStage(key) >= 0 ? stat : applyStatStage(stat, dStage(key), 3));
  const screen = d => (field.doubles && field.defendersAlive >= 2 ? 2 * idiv(d, 3) : idiv(d, 2));

  if (physical) {
    dmg = offense(attack, 'attack') * power * levelFactor;
    dmg = idiv(idiv(dmg, defenseStat(defense, 'defense')), 50);
    if (hasStatus(A.status, 'BURN') && !aAbility.has('GUTS')) dmg = idiv(dmg, 2);
    if (field.reflect && !crit && !aAbility.has('INFILTRATOR')) dmg = screen(dmg);
    if (spreadCut) dmg = spread(dmg);
    if (dmg === 0) dmg = 1;
  }
  if (type === 'MYSTERY' || type === '???') dmg = 0;
  if (!physical && type !== 'MYSTERY' && type !== '???') {
    dmg = offense(spAttack, 'spAttack') * power * levelFactor;
    dmg = idiv(idiv(dmg, defenseStat(spDefense, 'spDefense')), 50);
    if (field.lightScreen && !crit && !aAbility.has('INFILTRATOR')) dmg = screen(dmg);
    if (spreadCut) dmg = spread(dmg);
    const weather = field.weather;
    if (isRainy(weather)) {
      if (type === 'FIRE') dmg = idiv(dmg, 2);
      if (type === 'WATER') dmg = idiv(15 * dmg, 10);
    }
    if (isLowLight(weather) && isSolarMove(input)) dmg = idiv(dmg, 2);
    if (isSunny(weather)) {
      if (type === 'FIRE') dmg = idiv(15 * dmg, 10);
      if (type === 'WATER') dmg = idiv(dmg, 2);
    }
    if (type === 'FIRE' && A.flashFire) dmg = idiv(15 * dmg, 10);
  }
  dmg += 2;

  // Cmd_trysetfutureattack: CalculateBaseDamage, then Helping Hand ×1.5.
  if (input.typeless) return result({ damage: A.helpingHand ? idiv(dmg * 15, 10) : dmg });

  // Cmd_damagecalc
  if (crit) dmg = critMultiplier(generation) === 2 ? dmg * 2 : idiv(dmg * 15, 10);
  dmg *= input.dmgMultiplier ?? 1;
  if (A.charged && type === 'ELECTRIC') dmg *= 2;
  if (A.helpingHand) dmg = idiv(dmg * 15, 10);

  // Cmd_typecalc (skipped entirely for Struggle)
  if (input.moveId === STRUGGLE) return result({ damage: applyRandom(dmg, input.randomRoll) });
  const stabBy = teraStabMod(A, type, aAbility);
  const stab = stabBy !== null;
  if (stab) dmg = applyMods(dmg, [stabBy], idiv);
  if (dAbility.has('LEVITATE') && type === 'GROUND') {
    return result({ stab, effectiveness: 0, immune: true, immuneBy: 'LEVITATE' });
  }
  const foresight = D.foresight || aAbility.has('SCRAPPY');
  const { multipliers, weakenedByWinds } = weatherTypeMultipliers(type, D.types, generation, field.weather, foresight);
  for (const m of multipliers) {
    if (m === 0) { dmg = 0; continue; }
    dmg = idiv(dmg * m, 10);
    if (dmg === 0) dmg = 1;
  }
  const effectiveness = product(multipliers);
  if (multipliers.includes(0)) return result({ multipliers, stab, effectiveness: 0, immune: true, immuneBy: 'TYPE' });
  const superEffective = multipliers.includes(20);
  const notVery = multipliers.includes(5);
  if (dAbility.has('WONDER_GUARD') && feature(generation, 'trapAndWonderGuard') && (!superEffective || notVery)) {
    return result({ multipliers, stab, effectiveness, immune: true, immuneBy: 'WONDER_GUARD' });
  }
  dmg = Math.max(1, applyMods(dmg, abilityFinalMods(view, effectiveness), idiv));

  return result({ damage: applyRandom(dmg, input.randomRoll), multipliers, stab, effectiveness, weakenedByWinds });
}

/** Rock types' Sp. Def ×1.5 in a sandstorm (the useModernSandstormSpDef battle feature). */
function sandSpDefBoost(weather, D, generation) {
  return normalizeKey(weather) === WEATHER.SANDSTORM && feature(generation, 'useModernSandstormSpDef')
    && (D.types ?? []).some(t => normalizeKey(t) === 'ROCK');
}

function applyRandom(dmg, roll = 0) {
  if (dmg === 0) return 0;
  return Math.max(1, idiv(dmg * (100 - roll), 100));
}

/**
 * The random damage factor on its own, for damage computed earlier (`typeless` Future Sight):
 * pokecrystal BattleCommand_DamageVariation (Gen 1/2: ×roll/255 when damage ≥ 2) or pokeemerald
 * ApplyRandomDmgMultiplier (Gen 3+: ×(100−roll)/100, at least 1).
 *
 * @param {number} dmg
 * @param {number} [roll] - from `rollDamageRandom`; omit for the max roll
 * @param {number|object} [generation=3]
 * @returns {number}
 */
export function applyDamageRandom(dmg, roll, generation = 3) {
  if (genNumber(generation) <= 2) return dmg >= 2 ? idiv(dmg * (roll ?? 255), 255) : dmg;
  return applyRandom(dmg, roll ?? 0);
}

/**
 * Generation 4+ damage (parameterised, not decomp-verified yet).
 * base = ((2L/5+2)·P·A/D)/50 + 2, then spread ×0.75, weather ×1.5/×0.5 (not on a Utility Umbrella holder),
 * crit (×2 Gen 4–5, ×1.5 Gen 6+), random (85..100)/100, STAB ×1.5, type, burn ×0.5,
 * screens ×0.5 (×2/3 in doubles). `randomRoll` is 0..15 (100 − roll).
 * Abilities: the Gen 3 stat ones (Huge Power, Hustle, Guts, Plus / Minus, Thick Fat, Marvel Scale, pinch),
 * Levitate and Wonder Guard, and the Gen 4 / 5 ones from mechanics/abilityDamage.js, each floored.
 * Weather beyond sun and rain: Solar Beam / Blade power ×0.5 in low light (by the attacker's weather: a Utility
 * Umbrella holder's Solar Beam isn't halved in rain), Rock Sp. Def ×1.5 in a sandstorm (useModernSandstormSpDef),
 * Ice Def ×1.5 in snow, and strong winds on Flying types.
 * Held items: itemPowerMods, itemAttackMods and itemDefenseMods below. Explosion and Self-Destruct halve the
 * target's Defense in Gen 4 only (from Gen 5 they don't).
 *
 * @param {DamageInput} input
 * @param {number|object} generation
 * @returns {DamageResult}
 */
export function calcDamageModern(input, generation) {
  const gen = genNumber(generation);
  const { attacker: A, defender: D, field = {}, moveType, mods: move = {} } = input;
  if (!input.power) return result({});
  const type = normalizeKey(moveType);
  const physical = move.physical ?? isPhysical(input, generation);
  const aKey = move.attackStat ?? (physical ? 'attack' : 'spAttack');
  const dKey = move.defenseStat ?? (physical ? 'defense' : 'spDefense');
  // Foul Play hits with the target's Attack; Wonder Room swaps the two raw defences, not their stages.
  const S = move.targetAttack ? D : A;
  const rawKey = key => (!field.wonderRoom ? key : { defense: 'spDefense', spDefense: 'defense' }[key] ?? key);
  const crit = !!input.isCrit;
  const aAbility = abilitySet(A.ability);
  const dAbility = targetAbilities(move.ignoreAbility ? new Set([...aAbility, 'MOLD_BREAKER']) : aAbility, abilitySet(D.ability));
  const view = { a: aAbility, d: dAbility, type, physical, input };
  const floor = (n, d) => Math.floor(n / d);

  let power = input.power;
  if ([...aAbility].some(a => PINCH_ABILITY_TYPE[a] === type) && A.hp <= Math.floor(A.maxHp / 3)) power = floor(power * 3, 2);
  if (isLowLight(weatherFor(field.weather, A.holdEffect)) && isSolarMove(input)) power = floor(power, 2);
  power = Math.max(1, applyMods(power, [...abilityPowerMods(view), ...fieldPowerMods(input, type, gen), ...itemPowerMods(A, type, gen)], floor));

  const atkStage = readStage(stage(S, aKey), aAbility, dAbility, generation);
  const defStage = move.ignoreDefenseStages ? 0 : readStage(stage(D, dKey), dAbility, aAbility, generation);
  // The Gen 3 stat abilities, then the Gen 4 / 5 ones (mechanics/abilityDamage.js), on the raw stat.
  const atkMods = [];
  if (physical && (aAbility.has('HUGE_POWER') || aAbility.has('PURE_POWER'))) atkMods.push([2, 1]);
  if (physical && aAbility.has('HUSTLE')) atkMods.push([3, 2]);
  if (physical && aAbility.has('GUTS') && hasStatus(A.status)) atkMods.push([3, 2]);
  if (!physical && (aAbility.has('PLUS') || aAbility.has('MINUS')) && A.plusMinus) atkMods.push([3, 2]);
  if (dAbility.has('THICK_FAT') && (type === 'FIRE' || type === 'ICE')) atkMods.push([1, 2]);
  atkMods.push(...abilityAttackMods(view), ...itemAttackMods(A, physical, gen));
  const defMods = [...abilityDefenseMods(view), ...itemDefenseMods(D, rawKey(dKey), gen)];
  if (gen === 4 && isExplosionEffect(input.moveEffect)) defMods.push([1, 2]);
  if (dKey === 'defense' && dAbility.has('MARVEL_SCALE') && hasStatus(D.status)) defMods.push([3, 2]);
  if (dKey === 'spDefense' && sandSpDefBoost(field.weather, D, generation)) defMods.push([3, 2]);
  if (dKey === 'defense' && normalizeKey(field.weather) === WEATHER.SNOW && (D.types ?? []).some(t => normalizeKey(t) === 'ICE')) {
    defMods.push([3, 2]);
  }
  // Badge boosts (only with the badgeBoosts battle feature on; off from Gen 4) sit on the raw stat, as in Gen 3.
  const rawAtk = applyMods(badge(S, aKey, S.stats[rawKey(aKey)], generation), atkMods, floor);
  const rawDef = applyMods(badge(D, dKey, D.stats[rawKey(dKey)], generation), defMods, floor);
  const atk = applyStatStage(rawAtk, crit && atkStage < 0 ? 0 : atkStage, gen);
  const def = Math.max(1, applyStatStage(rawDef, crit && defStage > 0 ? 0 : defStage, gen));

  let dmg = idiv(idiv((idiv(2 * input.level, 5) + 2) * power * atk, def), 50) + 2;
  if (field.doubles && input.spread && field.defendersAlive >= 2) dmg = Math.floor(dmg * (feature(generation, 'useModernSpreadMultiplier') ? 0.75 : 0.5));
  const steam = move.sunBoosts && type === 'WATER' && isSunny(weatherFor(field.weather, D.holdEffect));
  dmg = applyMods(dmg, [steam ? [3, 2] : sunRainMod(field.weather, type, D.holdEffect)], floor);
  if (type === 'FIRE' && A.flashFire) dmg = floor(dmg * 3, 2);
  if (crit) dmg = Math.floor(dmg * critMultiplier(generation));
  dmg = idiv(dmg * (100 - (input.randomRoll ?? 0)), 100);
  const stabBy = teraStabMod(A, type, aAbility);
  const stab = stabBy !== null;
  if (stab) dmg = applyMods(dmg, [stabBy], floor);
  if (type === 'GROUND' && !move.hitsAirborne && !D.grounded) {
    if (dAbility.has('LEVITATE')) return result({ stab, effectiveness: 0, immune: true, immuneBy: 'LEVITATE' });
    if (D.airborne) return result({ stab, effectiveness: 0, immune: true, immuneBy: 'TYPE' });
  }
  const { multipliers, weakenedByWinds } = modernTypeMultipliers(input, type, generation, D.foresight || aAbility.has('SCRAPPY'));
  const effectiveness = product(multipliers);
  if (effectiveness === 0) return result({ multipliers, stab, effectiveness, immune: true, immuneBy: 'TYPE' });
  if (dAbility.has('WONDER_GUARD') && feature(generation, 'trapAndWonderGuard') && effectiveness <= 1) {
    return result({ multipliers, stab, effectiveness, immune: true, immuneBy: 'WONDER_GUARD' });
  }
  dmg = Math.floor(dmg * effectiveness);
  if (physical && hasStatus(A.status, 'BURN') && !aAbility.has('GUTS')) dmg = Math.floor(dmg * 0.5);
  if (!crit && !aAbility.has('INFILTRATOR') && (field.auroraVeil || (physical ? field.reflect : field.lightScreen))) {
    dmg = Math.floor(dmg * (field.doubles && field.defendersAlive >= 2 ? 2 / 3 : 0.5));
  }
  if (move.superEffectiveBoost && effectiveness > 1) dmg = floor(dmg * 5461, 4096);
  dmg = applyMods(dmg, abilityFinalMods(view, effectiveness), floor);
  return result({ damage: Math.max(1, dmg), multipliers, stab, effectiveness, weakenedByWinds });
}

// ─── Held items, Gen 4+ (pokeemerald-expansion CalcMoveBasePowerAfterModifiers, CalcAttackStat, CalcDefenseStat) ───

const holds = (side, item, ...species) => normalizeKey(side.holdEffect) === item
  && (!species.length || species.includes(normalizeKey(side.species)));

/** Type boosters raise the move's power (×1.2); so does Soul Dew from Gen 7, for Psychic and Dragon moves. */
function itemPowerMods(A, type, gen) {
  if (holds(A, `${type}_POWER`)) return [[100 + (A.holdParam ?? 20), 100]];
  if (gen >= 7 && (type === 'PSYCHIC' || type === 'DRAGON') && holds(A, 'SOUL_DEW', 'LATIAS', 'LATIOS')) return [[6, 5]];
  return [];
}

/** Items on the attacking stat. Light Ball raises both Attack and Sp. Atk (Sp. Atk only in Gen 3). */
function itemAttackMods(A, physical, gen) {
  if (holds(A, 'LIGHT_BALL', 'PIKACHU')) return [[2, 1]];
  if (physical) {
    if (holds(A, 'CHOICE_BAND')) return [[3, 2]];
    return holds(A, 'THICK_CLUB', 'CUBONE', 'MAROWAK') ? [[2, 1]] : [];
  }
  if (holds(A, 'DEEP_SEA_TOOTH', 'CLAMPERL')) return [[2, 1]];
  return gen <= 6 && holds(A, 'SOUL_DEW', 'LATIAS', 'LATIOS') ? [[3, 2]] : [];
}

/** Items on the defending stat; `key` is the stat really used ('defense' or 'spDefense'). */
function itemDefenseMods(D, key, gen) {
  if (key === 'defense') return holds(D, 'METAL_POWDER', 'DITTO') ? [[2, 1]] : [];
  if (holds(D, 'DEEP_SEA_SCALE', 'CLAMPERL')) return [[2, 1]];
  return gen <= 6 && holds(D, 'SOUL_DEW', 'LATIAS', 'LATIOS') ? [[3, 2]] : [];
}

const EARTH_SHAKERS = new Set([89, 222, 523]); // Earthquake, Magnitude, Bulldoze
const TERRAIN_BOOST = { ELECTRIC_TERRAIN: 'ELECTRIC', GRASSY_TERRAIN: 'GRASS', PSYCHIC_TERRAIN: 'PSYCHIC' };

/**
 * Power changes from the field and from moves used beforehand: Charge ×2, Helping Hand ×1.5, Mud / Water Sport ×1/3
 * (×1/2 before Gen 5), and the terrains (×1.5, ×1.3 from Gen 8, for a grounded user; Misty Terrain halves Dragon
 * moves and Grassy Terrain Earthquake, Magnitude and Bulldoze on a grounded target).
 */
function fieldPowerMods(input, type, gen) {
  const { attacker: A, defender: D, field = {} } = input;
  const mods = [];
  if (A.charged && type === 'ELECTRIC') mods.push([2, 1]);
  if (A.helpingHand) mods.push([3, 2]);
  const sport = gen >= 5 ? [1, 3] : [1, 2];
  if (field.mudSport && type === 'ELECTRIC') mods.push(sport);
  if (field.waterSport && type === 'FIRE') mods.push(sport);
  if (A.grounded && TERRAIN_BOOST[field.terrain] === type) mods.push(gen >= 8 ? [13, 10] : [3, 2]);
  if (D.grounded && field.terrain === 'MISTY_TERRAIN' && type === 'DRAGON') mods.push([1, 2]);
  if (D.grounded && field.terrain === 'GRASSY_TERRAIN' && EARTH_SHAKERS.has(input.moveId)) mods.push([1, 2]);
  return mods;
}

/**
 * The type multipliers with the exceptions later moves bring: a grounded Flying type (or Thousand Arrows' target)
 * takes Ground moves, Miracle Eye opens Dark types to Psychic moves, Freeze-Dry is super effective on Water,
 * Flying Press adds a second type, and Tar Shot doubles Fire. A Stellar move (Tera Blast) is super effective on a
 * Terastallized target and neutral on everything else.
 */
function modernTypeMultipliers(input, type, generation, foresight) {
  const { defender: D, field = {}, mods = {} } = input;
  if (type === STELLAR) return { multipliers: [D.teraType ? 20 : 10], weakenedByWinds: false };
  const without = t => D.types.filter(x => normalizeKey(x) !== t);
  let types = D.types;
  if (type === 'GROUND' && (D.grounded || mods.hitsAirborne)) types = without('FLYING');
  if (type === 'PSYCHIC' && D.miracleEye) types = without('DARK');
  const special = mods.superEffectiveOn && D.types.some(t => normalizeKey(t) === mods.superEffectiveOn);
  if (special) types = without(mods.superEffectiveOn);
  const { multipliers, weakenedByWinds } = weatherTypeMultipliers(type, types, generation, field.weather, foresight);
  const all = [...multipliers];
  if (special) all.push(20);
  if (mods.extraType) all.push(...weatherTypeMultipliers(mods.extraType, D.types, generation, field.weather, foresight).multipliers);
  if (D.tarShot && type === 'FIRE') all.push(20);
  return { multipliers: all, weakenedByWinds };
}

/** The `legendsStatus` feature: a frostbitten attacker's special moves do half, and a drowsy target takes a third more. */
const legendsStatusDamageMods = (input, generation) => (!feature(generation, 'legendsStatus') ? [] : [
  !isPhysical(input, generation) && hasStatus(input.attacker?.status, 'FREEZE') ? [1, 2] : [1, 1],
  hasStatus(input.defender?.status, 'SLEEP') ? [4, 3] : [1, 1],
]);

/**
 * Damage for one hit of a move, using the generation's formula and ordering.
 * The caller supplies the random roll (`input.randomRoll`) and the crit result, so
 * this function is pure. Omit `randomRoll` for maximum damage.
 *
 * @param {DamageInput} input
 * @param {number|object} [generation=3]
 * @returns {DamageResult}
 */
export function calcMoveDamage(input, generation = 3) {
  const gen = genNumber(generation);
  const calc = { 1: calcDamageGen1, 2: calcDamageGen2, 3: calcDamageGen3 }[gen] ?? calcDamageModern;
  const out = calc(input, generation);
  if (input.typeless || !out.damage) return out;
  const mods = [
    mapWeatherDamageMod(input.field?.weather, input.moveType, input.attacker),
    ...legendsStatusDamageMods(input, generation),
  ].filter(([num, den]) => num !== den);
  if (!mods.length) return out;
  return { ...out, damage: Math.max(1, mods.reduce((damage, [num, den]) => idiv(damage * num, den), out.damage)) };
}

/**
 * Roll the random damage factor for a generation.
 * Gen 1/2: 217..255 (pokered/pokecrystal rejection loop). Gen 3+: 0..15.
 * @param {{int:function(number):number}} rng
 * @param {number|object} [generation=3]
 */
export function rollDamageRandom(rng, generation = 3) {
  if (genNumber(generation) <= 2) return rollDamageVariationGen12(rng);
  return rng.int(16);
}
