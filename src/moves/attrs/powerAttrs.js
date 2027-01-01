import MoveAttr from './MoveAttr.js';
import { STATUS } from '../../status.js';
import { VOLATILE } from '../../volatile.js';
import { WEATHER, weatherFor } from '../../weather.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import { genNumber, normalizeKey, abilityIs } from '../../mechanics/util.js';

/** Per-use scratch state shared by every trigger of one move use (`p.state`). */
export const useState = p => (p.state ??= {});

/**
 * Attrs on the `power` trigger: they change a damaging move's power, type or damage multiplier
 * before the damage formula runs, per target and per hit.
 *
 * Params on `power`: `power` (in/out), `moveType` (in/out), `dmgMultiplier` (out, Gen 3
 * sDMG_MULTIPLIER; the engine folds it into power in Gen 1/2), `hitIndex` (0-based),
 * `noRandom` / `noCrit` (out), `leaveOneHp` (out, False Swipe), `skipDamage` (out: the attr
 * handled this hit itself, e.g. Present healing).
 */
export class VariablePowerAttr extends MoveAttr {
  static key = 'VariablePowerAttr';
  static defaultTrigger = 'power';
}

// ─── HP and weight ──────────────────────────────────────────────────────────

/** pokeemerald sWeightToDamageTable (kg upper bound → power). */
const WEIGHT_POWER = [[10, 20], [25, 40], [50, 60], [100, 80], [200, 100]];

/**
 * A battler's weight in kg for weight-based moves: Heavy Metal doubles it, Light Metal halves it
 * (to 0.1 kg at least), unless the user has Mold Breaker (Gen 5 abilities).
 * @param {import('../../mechanics/context.js').BattlerView} b
 * @param {import('../../mechanics/context.js').BattlerView} [user] - the move's user (Mold Breaker)
 */
export function battlerWeight(b, user) {
  const lost = (b.getTag?.('AUTOTOMIZED')?.layers ?? 0) * 100;
  const w = lost ? Math.max(0.1, (b.weight ?? 0) - lost) : b.weight ?? 0;
  if (user && user !== b && ['MOLD_BREAKER', 'TURBOBLAZE', 'TERAVOLT'].some(k => abilityIs(user, k))) return w;
  if (abilityIs(b, 'HEAVY_METAL')) return w * 2;
  if (abilityIs(b, 'LIGHT_METAL')) return Math.max(0.1, Math.floor(w * 5) / 10);
  return w;
}

/** Low Kick (Gen 3): power from the target's weight (battlerWeight). */
export class WeightPowerAttr extends VariablePowerAttr {
  static key = 'WeightPowerAttr';

  apply(p) {
    const w = battlerWeight(p.target, p.user);
    p.power = (WEIGHT_POWER.find(([max]) => w < max) ?? [0, 120])[1];
    return true;
  }
}

/** pokeemerald sFlailHpScaleToPowerTable: HP scaled to 48 → power. */
const FLAIL_POWER = [[1, 200], [4, 150], [9, 100], [16, 80], [32, 40], [48, 20]];

/** Flail / Reversal: the less HP the user has, the more power. */
export class LowHpPowerAttr extends VariablePowerAttr {
  static key = 'LowHpPowerAttr';

  apply(p) {
    const { hp, maxHp } = p.user;
    let scaled = Math.floor(hp * 48 / maxHp);
    if (scaled === 0 && hp > 0) scaled = 1;
    p.power = (FLAIL_POWER.find(([max]) => scaled <= max) ?? FLAIL_POWER[FLAIL_POWER.length - 1])[1];
    return true;
  }
}

/** Eruption / Water Spout: power × HP / max HP (minimum 1). */
export class HpRatioPowerAttr extends VariablePowerAttr {
  static key = 'HpRatioPowerAttr';

  apply(p) {
    p.power = Math.max(1, Math.floor(p.power * p.user.hp / p.user.maxHp));
    return true;
  }
}

/** Return (`inverse` false) / Frustration (true): power from friendship, 10 × f / 25. */
export class FriendshipPowerAttr extends VariablePowerAttr {
  static key = 'FriendshipPowerAttr';

  constructor(inverse = false, opts = {}) {
    super(opts);
    this.inverse = inverse;
  }

  apply(p) {
    const f = p.user.friendship ?? 0;
    p.power = Math.max(1, Math.floor(10 * (this.inverse ? 255 - f : f) / 25));
    return true;
  }
}

// ─── Random power ───────────────────────────────────────────────────────────

/** pokeemerald Cmd_magnitudedamagecalculation: roll % 100 below → [magnitude, power]. */
const MAGNITUDES = [[5, 4, 10], [15, 5, 30], [35, 6, 50], [65, 7, 70], [85, 8, 90], [95, 9, 110], [100, 10, 150]];

/**
 * Magnitude: one roll per use on the `charge` trigger (right after "X used MAGNITUDE!", label
 * `magnitude`), announced as "Magnitude 7!"; every target takes that power.
 */
export class MagnitudePowerAttr extends MoveAttr {
  static key = 'MagnitudePowerAttr';
  static defaultTrigger = ['charge', 'power'];

  apply(p) {
    const state = useState(p);
    if (p.trigger === 'charge' || state.magnitude == null) {
      const r = p.ctx.rng.int(100, 'magnitude');
      state.magnitude = MAGNITUDES.find(([max]) => r < max);
      p.ctx.message('magnitude', { magnitude: state.magnitude[1] });
    }
    if (p.trigger === 'power') p.power = state.magnitude[2];
    return true;
  }
}

/**
 * Present: roll & 0xFF (label `present`): < 102 → 40, < 178 → 80, < 204 → 120, else heal the
 * target by 1/4 max HP (fails at full HP) instead of dealing damage.
 */
export class PresentAttr extends VariablePowerAttr {
  static key = 'PresentAttr';

  apply(p) {
    const r = p.ctx.rng.int(256, 'present');
    if (r < 102) p.power = 40;
    else if (r < 178) p.power = 80;
    else if (r < 204) p.power = 120;
    else {
      p.skipDamage = true;
      const { target, ctx } = p;
      if (target.hp >= target.maxHp) ctx.message('cantReceiveGift', { pokemon: target });
      else ctx.heal(target, Math.max(1, Math.floor(target.maxHp / 4)), { cause: 'move', source: p.user });
    }
    return true;
  }
}

// ─── Type from the user ─────────────────────────────────────────────────────

/** Gen 3 Hidden Power types in pokeemerald order (Normal and ??? excluded). */
const HIDDEN_POWER_TYPES = [
  'FIGHTING', 'FLYING', 'POISON', 'GROUND', 'ROCK', 'BUG', 'GHOST', 'STEEL',
  'FIRE', 'WATER', 'GRASS', 'ELECTRIC', 'PSYCHIC', 'ICE', 'DRAGON', 'DARK',
];

/**
 * Hidden Power type and power from IVs (Gen 3: pokeemerald Cmd_hiddenpowercalc) or DVs (Gen 2).
 * @param {{hp:number, attack:number, defense:number, speed:number, spAttack:number, spDefense:number}} ivs
 * @param {number|object} [generation=3]
 * @returns {{type: string, power: number}}
 */
export function hiddenPower(ivs, generation = 3) {
  if (genNumber(generation) <= 2) {
    const { attack: a, defense: d, speed: s, spAttack: c } = ivs;
    const type = HIDDEN_POWER_TYPES[((a & 3) << 2) | (d & 3)];
    const msb = ((c >> 3) & 1) | (((s >> 3) & 1) << 1) | (((d >> 3) & 1) << 2) | (((a >> 3) & 1) << 3);
    return { type, power: Math.floor((5 * msb + (c & 3)) / 2) + 31 };
  }
  const order = ['hp', 'attack', 'defense', 'speed', 'spAttack', 'spDefense'];
  let typeBits = 0;
  let powerBits = 0;
  order.forEach((k, i) => {
    typeBits |= (ivs[k] & 1) << i;
    powerBits |= ((ivs[k] & 2) >> 1) << i;
  });
  return { type: HIDDEN_POWER_TYPES[Math.floor(15 * typeBits / 63)], power: Math.floor(40 * powerBits / 63) + 30 };
}

export class HiddenPowerAttr extends VariablePowerAttr {
  static key = 'HiddenPowerAttr';

  apply(p) {
    const hp = hiddenPower(p.user.ivs ?? {}, p.ctx.generation);
    p.power = hp.power;
    p.moveType = hp.type;
    return true;
  }
}

// ─── Conditional doubling ───────────────────────────────────────────────────

const WEATHER_BALL_TYPE = {
  [WEATHER.RAIN]: 'WATER', [WEATHER.HEAVY_RAIN]: 'WATER',
  [WEATHER.SUN]: 'FIRE', [WEATHER.HARSH_SUN]: 'FIRE',
  [WEATHER.SANDSTORM]: 'ROCK',
  [WEATHER.HAIL]: 'ICE', [WEATHER.SNOW]: 'ICE',
  [WEATHER.FOG]: null,
};

/**
 * Weather Ball: ×2 and the weather's type in any weather but strong winds. In fog it stays Normal at ×2
 * (pokeplatinum BtlCmd_CalcWeatherBallParams; pokeemerald-expansion B_WEATHER_ANY & ~B_WEATHER_STRONG_WINDS). The
 * user's weather counts: a Utility Umbrella holder's Weather Ball is plain in sun and rain.
 */
export class WeatherBallAttr extends VariablePowerAttr {
  static key = 'WeatherBallAttr';

  apply(p) {
    const weather = weatherFor(p.ctx.weather, p.user?.holdEffect);
    if (!(weather in WEATHER_BALL_TYPE)) return false;
    const type = WEATHER_BALL_TYPE[weather];
    p.dmgMultiplier = (p.dmgMultiplier ?? 1) * 2;
    if (type) p.moveType = type;
    return true;
  }
}

const FACADE_STATUSES = new Set([STATUS.POISON, STATUS.TOXIC, STATUS.BURN, STATUS.PARALYZE]);

/** Facade: ×2 while the user is poisoned, burned or paralyzed. */
export class FacadeAttr extends VariablePowerAttr {
  static key = 'FacadeAttr';

  canApply(p) { return FACADE_STATUSES.has(p.user.status); }

  apply(p) {
    p.dmgMultiplier = (p.dmgMultiplier ?? 1) * 2;
    return true;
  }
}

/**
 * SmellingSalt: ×2 against a paralyzed target without a Substitute, then cures it
 * (`power` and `hit` triggers).
 */
export class SmellingSaltAttr extends MoveAttr {
  static key = 'SmellingSaltAttr';
  static defaultTrigger = ['power', 'hit'];

  canApply(p) {
    const t = p.target;
    return !!t && t.status === STATUS.PARALYZE && !t.hasTag(VOLATILE.SUBSTITUTE) && !(p.trigger === 'hit' && t.fainted);
  }

  apply(p) {
    if (p.trigger === 'power') p.dmgMultiplier = (p.dmgMultiplier ?? 1) * 2;
    else if (p.ctx.cureStatus(p.target, { silent: true })) p.ctx.message('curedParalysis', { pokemon: p.target });
    return true;
  }
}

/** Revenge: ×2 if the target damaged the user earlier this turn. */
export class RevengeAttr extends VariablePowerAttr {
  static key = 'RevengeAttr';

  canApply(p) { return (p.user.hitThisTurnBy ?? []).includes(p.target.index); }

  apply(p) {
    p.dmgMultiplier = (p.dmgMultiplier ?? 1) * 2;
    return true;
  }
}

// ─── Consecutive use ────────────────────────────────────────────────────────

/**
 * Fury Cutter: power doubles with each consecutive successful use (×2^(n−1), n ≤ 5).
 * pokeemerald resets the count only on a miss, a lost turn or a switch, not when another move
 * is used in between. Counter tag: FURY_CUTTER `{count}`.
 */
export class FuryCutterAttr extends MoveAttr {
  static key = 'FuryCutterAttr';
  static defaultTrigger = ['power', 'afterMove'];

  apply(p) {
    const { user, ctx } = p;
    const state = useState(p);
    if (p.trigger === 'power') {
      state.furyCutter = Math.min(5, (user.getTag(VOLATILE.FURY_CUTTER)?.count ?? 0) + 1);
      p.power *= 2 ** (state.furyCutter - 1);
    } else {
      ctx.updateTag(user, VOLATILE.FURY_CUTTER, p.anyHit && state.furyCutter ? { count: state.furyCutter } : null);
    }
    return true;
  }
}

/**
 * Rollout / Ice Ball: five turns locked in, power 30 × 2^(n−1), doubled after Defense Curl.
 * A miss ends it. Lock tag: ROLLOUT `{count}` (hits so far).
 */
export class RolloutAttr extends MoveAttr {
  static key = 'RolloutAttr';
  static defaultTrigger = ['power', 'afterMove'];

  apply(p) {
    const { user, ctx } = p;
    const count = user.getTag(VOLATILE.ROLLOUT)?.count ?? 0;
    if (p.trigger === 'power') {
      p.power *= 2 ** count;
      if (user.hasTag(VOLATILE.DEFENSE_CURL)) p.power *= 2;
      return true;
    }
    const next = count + 1;
    if (!p.anyHit || next >= 5 || user.fainted) ctx.removeTag(user, VOLATILE.ROLLOUT, { silent: true });
    else if (count === 0) ctx.addTag(user, VOLATILE.ROLLOUT, { count: next }, { silent: true });
    else ctx.updateTag(user, VOLATILE.ROLLOUT, { count: next });
    return true;
  }
}

/**
 * Triple Kick: three hits of power 10 / 20 / 30, each with its own accuracy check
 * (`hits` sets `hitCount` and `accuracyEachHit`).
 */
export class TripleKickAttr extends MoveAttr {
  static key = 'TripleKickAttr';
  static defaultTrigger = ['hits', 'power'];

  apply(p) {
    if (p.trigger === 'hits') {
      p.hitCount = 3;
      p.accuracyEachHit = true;
    } else {
      p.power *= (p.hitIndex ?? 0) + 1;
    }
    return true;
  }
}

// ─── Damage shaping ─────────────────────────────────────────────────────────

/** False Swipe: leaves the target with at least 1 HP. */
export class FalseSwipeAttr extends VariablePowerAttr {
  static key = 'FalseSwipeAttr';

  apply(p) {
    p.leaveOneHp = true;
    return true;
  }
}

/** Brick Break: shatters Reflect and Light Screen on the foe's side before the damage. */
export class BrickBreakAttr extends VariablePowerAttr {
  static key = 'BrickBreakAttr';

  canApply(p) { return (p.hitIndex ?? 0) === 0; }

  apply(p) {
    const { ctx, user } = p;
    // pokeemerald: always the attacker's opposing side.
    const side = user.side === 'player' ? 'enemy' : 'player';
    const a = ctx.removeSideCondition(side, SIDE_CONDITION.REFLECT, { silent: true });
    const b = ctx.removeSideCondition(side, SIDE_CONDITION.LIGHT_SCREEN, { silent: true });
    const veil = ctx.removeSideCondition(side, SIDE_CONDITION.AURORA_VEIL, { silent: true });
    if (a || b || veil) ctx.message('wallShattered');
    return a || b || veil;
  }
}

/** Secret Power's secondary effect by battle terrain (Gen 3 Cmd_getsecretpowereffect). */
export const SECRET_POWER_EFFECT = Object.freeze({
  GRASS: 'SLEEP', LONG_GRASS: 'SLEEP', SAND: 'ACCURACY_DOWN', UNDERWATER: 'DEFENSE_DOWN',
  WATER: 'ATTACK_DOWN', POND: 'SPEED_DOWN', MOUNTAIN: 'CONFUSION', CAVE: 'FLINCH',
  BUILDING: 'PARALYSIS', PLAIN: 'PARALYSIS',
});

/** Normalised battle terrain key ('BUILDING' when unknown). */
export const terrainKey = t => (t && SECRET_POWER_EFFECT[normalizeKey(t)] ? normalizeKey(t) : 'BUILDING');
