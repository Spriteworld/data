/**
 * Move attack overrides — replace CalcDamage entirely for moves whose damage
 * is not calculated by the standard formula.
 *
 * Each entry is an onAttack(attacker, defender, generation) function that returns
 * a full info object:  { damage, critical, stab, typeEffectiveness, accuracy }
 *
 * accuracy: 0  signals a miss (level check failed, etc.) — ApplyActions shows "missed".
 * accuracy: 1  signals a hit.
 * accuracy: 0 + failed: true — ApplyActions shows "But it failed!" instead of "missed".
 *
 * When a move has an onAttack override the standard accuracy check in attack() is
 * skipped; the override is responsible for its own accuracy logic.
 *
 * @type {Object.<string, function>}
 */

import CalcDamage from '../../pokemon/utilities/calcDamage.js';
import { STATUS } from '../../status.js';
import { STATS } from '../../stats.js';
import { PHYSICAL, SPECIAL } from '../definitions.js';
import { WATER, FIRE, ROCK, ICE } from '../../types/definitions.js';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const HIT    = { critical: 1, stab: 1, typeEffectiveness: 1, accuracy: 1 };
const MISS   = { damage: 0, critical: 1, stab: 1, typeEffectiveness: 1, accuracy: 0 };
const FAILED = { ...MISS, failed: true };

// ─── Factories ─────────────────────────────────────────────────────────────────

/**
 * Always deals a fixed amount of damage regardless of stats or type.
 * @param {number} amount
 * @return {function}
 */
export function fixedDamage(amount) {
  return function onAttack(attacker, defender, generation) {
    return { ...HIT, damage: amount };
  };
}

/**
 * Deals damage equal to the attacker's level (Night Shade, Seismic Toss).
 * @return {function}
 */
export function levelDamage() {
  return function onAttack(attacker, defender, generation) {
    return { ...HIT, damage: attacker.level };
  };
}

/**
 * One-hit KO move.
 * Fails automatically if the attacker's level is lower than the defender's.
 * Otherwise rolls level-adjusted accuracy: (attacker.level − defender.level + 30)%.
 * On success sets damage to the defender's full current HP.
 * @return {function}
 */
export function ohko() {
  return function onAttack(attacker, defender, generation) {
    if (attacker.level < defender.level) return { ...MISS };
    const accuracy = attacker.level - defender.level + 30;
    if (Math.floor(Math.random() * 100) >= accuracy) return { ...MISS };
    return { ...HIT, damage: defender.currentHp };
  };
}

/**
 * Fury Cutter — power doubles with each consecutive use: 10 → 20 → 40 → 80 → 160.
 * Resets to base power (10) on the first use, after a miss, or when a different move is used.
 * The consecutive-use counter is maintained on attacker.volatileStatus.furyCutterCount
 * by BattlePokemon.attack() before this override is called.
 * `this` is the Move instance.
 * @return {function}
 */
export function furyCutter() {
  return function onAttack(attacker, defender, generation) {
    const count = attacker.volatileStatus?.furyCutterCount ?? 1;
    const power = Math.min(160, 10 * Math.pow(2, count - 1));
    const scaledMove = { ...this, power };

    if (this.accuracy !== null) {
      if (!(Math.random() * 100 < this.accuracy)) {
        if (attacker.volatileStatus) attacker.volatileStatus.furyCutterCount = 0;
        return { ...MISS };
      }
    }

    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Dream Eater — deals damage only if the target is asleep; has no effect otherwise.
 * Drain (50%) is handled separately by MOVE_EFFECTS and checks info.damage > 0.
 * `this` inside onAttack is the Move instance (called as move.onAttack(...)).
 * @return {function}
 */
export function dreamEater() {
  return function onAttack(attacker, defender, generation) {
    if ((defender.status?.[STATUS.SLEEP] ?? 0) === 0) {
      return { ...HIT, damage: 0 };
    }
    const info = CalcDamage.calculate(attacker, defender, this, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Self-Destruct / Explosion — halves the defender's Defense during damage
 * calculation (Gen 1–4 mechanic). The user fainting is handled by onEffect.
 * `this` inside onAttack is the Move instance.
 * @return {function}
 */
export function selfDestructAttack() {
  return function onAttack(attacker, defender, generation) {
    const origDef = defender.stats[STATS.DEFENSE];
    defender.stats[STATS.DEFENSE] = Math.max(1, Math.floor(origDef / 2));
    const info = CalcDamage.calculate(attacker, defender, this, undefined, generation);
    defender.stats[STATS.DEFENSE] = origDef;
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Fake Out — deals normal damage but only succeeds on the user's first turn in battle.
 * If the Pokémon has already acted, returns a "failed" signal instead of a miss.
 * The first-turn flag (attacker.isFirstTurn) is reset to false by BattlePokemon.attack()
 * after the move executes.
 * `this` inside onAttack is the Move instance.
 * @return {function}
 */
export function fakeOutAttack() {
  return function onAttack(attacker, defender, generation) {
    if (!attacker.isFirstTurn) {
      return { ...FAILED };
    }
    const info = CalcDamage.calculate(attacker, defender, this, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Super Fang — deals exactly half the target's current HP (min 1).
 * Includes its own accuracy check (typically 90%).
 * `this` is the Move instance.
 * @return {function}
 */
export function superFang() {
  return function onAttack(attacker, defender, generation) {
    if (this.accuracy !== null && !(Math.random() * 100 < this.accuracy)) {
      return { ...MISS };
    }
    return { ...HIT, damage: Math.max(1, Math.floor(defender.currentHp / 2)) };
  };
}

/**
 * Psywave — deals attacker.level × (0.5 + random [0, 1)) damage (min 1).
 * Includes its own accuracy check (80% in Gen 1–3).
 * `this` is the Move instance.
 * @return {function}
 */
export function psywave() {
  return function onAttack(attacker, defender, generation) {
    if (this.accuracy !== null && !(Math.random() * 100 < this.accuracy)) {
      return { ...MISS };
    }
    const damage = Math.max(1, Math.floor(attacker.level * (0.5 + Math.random())));
    return { ...HIT, damage };
  };
}

/**
 * Endeavor — reduces target HP to match attacker's current HP.
 * Fails if the attacker's HP is greater than or equal to the target's.
 * @return {function}
 */
export function endeavor() {
  return function onAttack(attacker, defender, generation) {
    if (attacker.currentHp >= defender.currentHp) return { ...FAILED };
    return { ...HIT, damage: defender.currentHp - attacker.currentHp };
  };
}

/**
 * Low-HP power scaling — power increases as the attacker's HP decreases.
 * Used by Flail and Reversal.
 *
 * Power table (% HP remaining):
 *   > 50%: 20  |  26–50%: 40  |  17–25%: 80  |
 *   10–16%: 100  |  5–9%: 150  |  ≤ 4%: 200
 *
 * `this` is the Move instance.
 * @return {function}
 */
export function lowHpPower() {
  return function onAttack(attacker, defender, generation) {
    if (this.accuracy !== null && !(Math.random() * 100 < this.accuracy)) {
      return { ...MISS };
    }
    const pct = attacker.currentHp * 100 / attacker.maxHp;
    let power;
    if (pct > 50)       power = 20;
    else if (pct >= 26) power = 40;
    else if (pct >= 17) power = 80;
    else if (pct >= 10) power = 100;
    else if (pct >= 5)  power = 150;
    else                power = 200;
    const scaledMove = { ...this, power };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Scaled-power move — power scales with the attacker's remaining HP fraction.
 * Used by Water Spout and Eruption (base power 150).
 *
 * Effective power = max(1, floor(basePower × currentHp / maxHp)).
 *
 * `this` is the Move instance.
 * @param {number} basePower - The move's maximum power (at full HP).
 * @return {function}
 */
export function scaledPower(basePower) {
  return function onAttack(attacker, defender, generation) {
    const power = Math.max(1, Math.floor(basePower * attacker.currentHp / attacker.maxHp));
    const scaledMove = { ...this, power };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Magnitude — randomly selects a magnitude level (4–10) with weighted probability,
 * then uses the associated power for damage calculation.
 *
 * Magnitude table:
 *   4: 10 (5%)  |  5: 30 (10%)  |  6: 50 (20%)  |  7: 70 (30%)  |
 *   8: 90 (20%) |  9: 110 (10%) |  10: 150 (5%)
 *
 * Returns info.magnitudeLevel so ApplyActions can log "Magnitude N!".
 * `this` is the Move instance.
 * @return {function}
 */
export function magnitude() {
  return function onAttack(attacker, defender, generation) {
    const roll = Math.random() * 100;
    let magnitudeLevel, power;
    if      (roll <  5) { magnitudeLevel = 4;  power = 10;  }
    else if (roll < 15) { magnitudeLevel = 5;  power = 30;  }
    else if (roll < 35) { magnitudeLevel = 6;  power = 50;  }
    else if (roll < 65) { magnitudeLevel = 7;  power = 70;  }
    else if (roll < 85) { magnitudeLevel = 8;  power = 90;  }
    else if (roll < 95) { magnitudeLevel = 9;  power = 110; }
    else                { magnitudeLevel = 10; power = 150; }
    const scaledMove = { ...this, power };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return { ...info, magnitudeLevel };
  };
}

/**
 * Rollout — power doubles each consecutive turn: 30 → 60 → 120 → 240 → 480.
 * Resets on a miss or when a different move is used.
 * The consecutive-use counter (rolloutCount) is maintained by BattlePokemon.attack().
 * `this` is the Move instance.
 * @return {function}
 */
export function rollout() {
  return function onAttack(attacker, defender, generation) {
    const count = attacker.volatileStatus?.rolloutCount ?? 1;
    const power = Math.min(480, 30 * Math.pow(2, count - 1));
    const scaledMove = { ...this, power };
    if (this.accuracy !== null) {
      if (!(Math.random() * 100 < this.accuracy)) {
        if (attacker.volatileStatus) attacker.volatileStatus.rolloutCount = 0;
        return { ...MISS };
      }
    }
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Pain Split — sets both Pokémon's HP to floor((user + target) / 2), capped at max HP.
 * Returns damage: 0 (the HP change is applied directly); the message comes from onEffect.
 * @return {function}
 */
export function painSplit() {
  return function onAttack(attacker, defender, generation) {
    const newHp = Math.floor((attacker.currentHp + defender.currentHp) / 2);
    attacker.currentHp = Math.min(newHp, attacker.maxHp);
    defender.currentHp = Math.min(newHp, defender.maxHp);
    return { ...HIT, damage: 0 };
  };
}

/**
 * Counter — deals 2× the last physical damage the user received this turn.
 * Fails if the user took no physical damage this turn.
 * Reads attacker._lastReceivedDamage, which is set in BattlePokemon.attack().
 * @return {function}
 */
export function counter() {
  return function onAttack(attacker, defender, generation) {
    const last = attacker._lastReceivedDamage;
    if (!last || last.damage === 0 || last.category !== PHYSICAL) return { ...FAILED };
    return { ...HIT, damage: last.damage * 2 };
  };
}

/**
 * Mirror Coat — deals 2× the last special damage the user received this turn.
 * Fails if the user took no special damage this turn.
 * Reads attacker._lastReceivedDamage, which is set in BattlePokemon.attack().
 * @return {function}
 */
export function mirrorCoat() {
  return function onAttack(attacker, defender, generation) {
    const last = attacker._lastReceivedDamage;
    if (!last || last.damage === 0 || last.category !== SPECIAL) return { ...FAILED };
    return { ...HIT, damage: last.damage * 2 };
  };
}

/**
 * Metal Burst — deals 1.5× the last damage the user received this turn (any category).
 * Fails if the user took no damage this turn.
 * Reads attacker._lastReceivedDamage, which is set in BattlePokemon.attack().
 * @return {function}
 */
export function metalBurst() {
  return function onAttack(attacker, defender, generation) {
    const last = attacker._lastReceivedDamage;
    if (!last || last.damage === 0) return { ...FAILED };
    return { ...HIT, damage: Math.floor(last.damage * 1.5) };
  };
}

/**
 * Spit Up — deals damage based on the user's stockpile count (power 100/200/300).
 * Fails if stockpile count is 0. Resets stockpile count; stat reversal is handled
 * by spitUpEffect() called as onEffect after damage.
 * `this` is the Move instance.
 * @return {function}
 */
export function spitUp() {
  return function onAttack(attacker, defender, generation) {
    const count = attacker.volatileStatus?.stockpileCount ?? 0;
    if (count === 0) return { ...FAILED };
    if (attacker.volatileStatus) attacker.volatileStatus.stockpileCount = 0;
    const scaledMove = { ...this, power: count * 100 };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return { ...info, stockpileConsumed: count };
  };
}

/**
 * Beat Up — each conscious, healthy party member (including the user) contributes
 * one 10-power hit. Requires attacker.team to be set; falls back to a single hit.
 * `this` is the Move instance.
 * @return {function}
 */
export function beatUp() {
  return function onAttack(attacker, defender, generation) {
    const hasStatus = mon => Object.values(mon.status || {}).some(v => v > 0);
    const allMembers = attacker.team?.pokemon ?? [attacker];
    const contributors = allMembers.filter(m => m.currentHp > 0 && !hasStatus(m));
    const hitCount = Math.max(1, contributors.length);
    const hitMove = { ...this, power: 10 };
    let totalDamage = 0;
    for (let i = 0; i < hitCount; i++) {
      const info = CalcDamage.calculate(attacker, defender, hitMove, undefined, generation);
      totalDamage += Math.max(0, info.damage || 0);
    }
    return { ...HIT, damage: totalDamage };
  };
}

/**
 * Facade — power 140 if the user has burn, poison, or paralysis; else 70.
 * `this` is the Move instance.
 * @return {function}
 */
export function facade() {
  return function onAttack(attacker, defender, generation) {
    const hasNonSleepStatus =
      (attacker.status?.[STATUS.BURN]    ?? 0) > 0 ||
      (attacker.status?.[STATUS.POISON]  ?? 0) > 0 ||
      (attacker.status?.[STATUS.TOXIC]   ?? 0) > 0 ||
      (attacker.status?.[STATUS.PARALYZE]?? 0) > 0;
    const power = hasNonSleepStatus ? 140 : 70;
    const scaledMove = { ...this, power };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Smelling Salts — power 120 if target is paralyzed; else 60.
 * Sets curedParalysis on the returned info for the onEffect handler to read.
 * `this` is the Move instance.
 * @return {function}
 */
export function smellingSalts() {
  return function onAttack(attacker, defender, generation) {
    const isParalyzed = (defender.status?.[STATUS.PARALYZE] ?? 0) > 0;
    const power = isParalyzed ? 120 : 60;
    const scaledMove = { ...this, power };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return { ...info, curedParalysis: isParalyzed };
  };
}

/**
 * Return — power based on the user's happiness (max 102 at happiness 255).
 * `this` is the Move instance.
 * @return {function}
 */
export function returnPower() {
  return function onAttack(attacker, defender, generation) {
    const happiness = attacker.happiness ?? 255;
    const power = Math.max(1, Math.floor(happiness * 2 / 5));
    const scaledMove = { ...this, power };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Frustration — power based on the inverse of the user's happiness (max 102 at happiness 0).
 * `this` is the Move instance.
 * @return {function}
 */
export function frustrationPower() {
  return function onAttack(attacker, defender, generation) {
    const happiness = attacker.happiness ?? 0;
    const power = Math.max(1, Math.floor((255 - happiness) * 2 / 5));
    const scaledMove = { ...this, power };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Hidden Power — fixed 60 power; type varies by IVs but IVs are not modelled.
 * `this` is the Move instance.
 * @return {function}
 */
export function hiddenPower() {
  return function onAttack(attacker, defender, generation, fieldState) {
    // Use the Pokémon's hidden power type if set (e.g. mon.hiddenPowerType = 'Fire').
    const type = attacker.hiddenPowerType ?? this.type;
    const scaledMove = { ...this, power: 60, type };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, fieldState, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Present — 40% 40-power, 30% 80-power, 10% 120-power, 20% heals target 80 HP.
 * Handles its own accuracy check.
 * `this` is the Move instance.
 * @return {function}
 */
export function present() {
  return function onAttack(attacker, defender, generation) {
    if (this.accuracy !== null && !(Math.random() * 100 < this.accuracy)) {
      return { ...MISS };
    }
    const roll = Math.random() * 100;
    if (roll < 40) {
      const scaledMove = { ...this, power: 40 };
      const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
      if (!('damage' in info) || info.damage < 0) info.damage = 0;
      return info;
    } else if (roll < 70) {
      const scaledMove = { ...this, power: 80 };
      const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
      if (!('damage' in info) || info.damage < 0) info.damage = 0;
      return info;
    } else if (roll < 80) {
      const scaledMove = { ...this, power: 120 };
      const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
      if (!('damage' in info) || info.damage < 0) info.damage = 0;
      return info;
    } else {
      // Heal target 80 HP
      const healAmt = Math.min(80, defender.maxHp - defender.currentHp);
      if (healAmt > 0) defender.currentHp = Math.min(defender.maxHp, defender.currentHp + healAmt);
      return { ...HIT, damage: 0, presentHeal: Math.max(0, healAmt) };
    }
  };
}

/**
 * Nature Power — becomes a 60-power Normal move (Swift-like, always hits).
 * `this` is the Move instance.
 * @return {function}
 */
export function naturePower() {
  return function onAttack(attacker, defender, generation, fieldState) {
    // Becomes a 60-power Normal Special move (Swift equivalent) in a default arena.
    // accuracy: null means it always hits; type remains Normal.
    const scaledMove = { ...this, power: 60, accuracy: null, category: 'special' };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, fieldState, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Weather Ball — type and power change with the current weather.
 * Normal/50 in clear weather; doubles to 100 power and changes type in any weather.
 * `this` is the Move instance; `weather` is passed as the 5th argument.
 * @return {function}
 */
export function weatherBallAttack() {
  return function onAttack(attacker, defender, generation, _fieldState, weather) {
    const wType = weather?.type;
    let type = this.type; // NORMAL in clear weather
    let power = 50;
    if (wType === 'rain')                       { type = WATER; power = 100; }
    else if (wType === 'sun')                   { type = FIRE;  power = 100; }
    else if (wType === 'sandstorm')             { type = ROCK;  power = 100; }
    else if (wType === 'hail')                  { type = ICE;   power = 100; }
    const scaledMove = { ...this, type, power };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Crash Attack — deals damage normally; on a miss the user takes 1 HP crash damage (Gen 1).
 * Includes its own accuracy check (so the override receives MISS + crashDamage on fail).
 * `this` is the Move instance.
 * @return {function}
 */
export function crashAttack() {
  return function onAttack(attacker, defender, generation) {
    if (this.accuracy !== null && !(Math.random() * 100 < this.accuracy)) {
      attacker.takeDamage(1);
      return { ...MISS, crashDamage: 1 };
    }
    const info = CalcDamage.calculate(attacker, defender, this, undefined, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Pursuit — deals 2× power if the target is currently switching out this turn.
 * The `pursuiting` flag is set on the move (or passed via fieldState) by ApplyActions
 * when it detects that the opponent's queued action is a SWITCH_POKEMON.
 * `this` is the Move instance.
 * @return {function}
 */
export function pursuitAttack() {
  return function onAttack(attacker, defender, generation, fieldState) {
    const power = fieldState?.pursuiting ? this.power * 2 : this.power;
    const scaledMove = { ...this, power };
    const info = CalcDamage.calculate(attacker, defender, scaledMove, fieldState, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Mirror Move — copies the target's last used move and uses it against them.
 * Fails if the target has not used a move yet, or if that move had no power.
 * `this` is the Move instance.
 * @return {function}
 */
export function mirrorMoveAttack() {
  return function onAttack(attacker, defender, generation, fieldState) {
    const lastMove = defender.lastUsedMove;
    if (!lastMove || !lastMove.power) return { ...FAILED };
    const info = CalcDamage.calculate(attacker, defender, lastMove, fieldState, generation);
    if (!('damage' in info) || info.damage < 0) info.damage = 0;
    return info;
  };
}

/**
 * Future Sight / Doom Desire — stores pending damage on the defender's fieldState side.
 * On the turn of use, deals 0 damage; ApplyActions will apply the stored damage two turns later.
 * Fails if a future attack is already pending for this side.
 * `this` is the Move instance.
 * @return {function}
 */
export function futureAttackSetup() {
  return function onAttack(attacker, defender, generation, fieldState) {
    if (fieldState?.futureSight) return { ...FAILED };
    const tempInfo = CalcDamage.calculate(attacker, defender, this, fieldState, generation);
    const pendingDmg = Math.max(1, tempInfo?.damage ?? 0);
    if (!fieldState) return { ...FAILED };
    fieldState.futureSight = { damage: pendingDmg, turnsLeft: 2 };
    return { damage: 0, accuracy: 1, critical: false, stab: false, typeEffectiveness: 1 };
  };
}

// ─── Registry ─────────────────────────────────────────────────────────────────

export const MOVE_OVERRIDES = {
  // Fixed damage
  'dragon rage':   fixedDamage(40),
  'sonic boom':    fixedDamage(20),

  // Level-based damage
  'night shade':   levelDamage(),
  'seismic toss':  levelDamage(),

  // One-hit KO
  'fissure':      ohko(),
  'horn drill':   ohko(),
  'guillotine':   ohko(),
  'sheer cold':   ohko(),

  // Sleep-conditional damage
  'dream eater':  dreamEater(),

  // Accumulating power
  'fury cutter':  furyCutter(),
  'rollout':      rollout(),

  // Self-KO moves — halve defender Defense (Gen 1–4)
  'self-destruct': selfDestructAttack(),
  'explosion':     selfDestructAttack(),

  // HP-based fixed damage
  'super fang':  superFang(),
  'psywave':     psywave(),
  'endeavor':    endeavor(),

  // HP-scaled power
  'flail':       lowHpPower(),
  'reversal':    lowHpPower(),
  'water spout': scaledPower(150),
  'eruption':    scaledPower(150),

  // Random power
  'magnitude':   magnitude(),

  // HP equalization
  'pain split':  painSplit(),

  // Retaliation moves
  'counter':     counter(),
  'mirror coat': mirrorCoat(),
  'metal burst': metalBurst(),

  // Stockpile cycle
  'spit up':     spitUp(),

  // Multi-member hit
  'beat up':     beatUp(),

  // Status-conditional power
  'facade':          facade(),
  'smelling salts':  smellingSalts(),

  // Happiness-based power
  'return':          returnPower(),
  'frustration':     frustrationPower(),

  // Fixed power (IV-free)
  'hidden power':    hiddenPower(),

  // Random effect / heal
  'present':         present(),

  // Terrain-independent move
  'nature power':    naturePower(),

  // Weather-variable type and power
  'weather ball':    weatherBallAttack(),

  // Crash damage on miss
  'high jump kick':  crashAttack(),
  'jump kick':       crashAttack(),

  // Double power if target is switching
  'pursuit':       pursuitAttack(),

  // Copy target's last move
  'mirror move':   mirrorMoveAttack(),

  // Delayed damage
  'future sight':  futureAttackSetup(),
  'doom desire':   futureAttackSetup(),
};
