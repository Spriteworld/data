import { STATUS } from '../../status.js';
import { VOLATILE } from '../../volatile.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import { FIELD_CONDITION } from '../../fieldConditions.js';
import { isIcy, isSunny, weatherFor } from '../../weather.js';
import { abilityIs, genNumber, hasStatus, normalizeKey } from '../../mechanics/util.js';
import { isUntakeableItem } from './itemMoveAttrs.js';
import {
  callMove, finalGambit, halfHpCost, healingWish, metalBurst, mistyExplosion, pledge, pollenPuff, skyDrop, stealStats, teamGuard,
} from './modernShared.js';
import { getMoveDef } from '../moveDefs.js';
import AddTagAttr from './AddTagAttr.js';
import ChargeAttr from './ChargeAttr.js';
import ConfuseAttr from './ConfuseAttr.js';
import DrainAttr from './DrainAttr.js';
import FirstTurnOnlyAttr from './FirstTurnOnlyAttr.js';
import FlinchAttr from './FlinchAttr.js';
import HealAttr from './HealAttr.js';
import MultiHitAttr from './MultiHitAttr.js';
import ProtectAttr from './ProtectAttr.js';
import RecoilAttr from './RecoilAttr.js';
import StatStageChangeAttr from './StatStageChangeAttr.js';
import StatusEffectAttr from './StatusEffectAttr.js';
import { HealBellAttr } from './statusMoveAttrs.js';
import { afterHit, needs, onHit, onSelf } from './EffectAttr.js';

// ─── Gen 4+ moves with effects of their own ─────────────────────────────────
// Rules follow pokeemerald-expansion (data/battle_scripts_1.s, battle_script_commands.c) at each
// generation's B_* settings.

const S = SIDE_CONDITION;
const F = FIELD_CONDITION;
const secondary = { secondary: true };
const through = { throughSubstitute: true };
export const other = side => (side === 'player' ? 'enemy' : 'player');
export const has = (b, type) => b.types.some(t => normalizeKey(t) === type);
export const boost = (p, b, stages, self = true) => Object.values(p.ctx.changeStatStages(b, stages, { source: p.user, self })).some(v => v !== 0);

/** The user's stats after the move hit, once however many targets it had. */
export const userStats = stages => () => [afterHit(p => boost(p, p.user, stages))];
/** A status move raising the user's stats. */
export const raise = stages => () => [new StatStageChangeAttr(stages, { selfTarget: true })];
/** Growth (Gen 5+): Attack and Sp. Atk, twice as much in sunshine. */
class GrowthAttr extends StatStageChangeAttr {
  constructor() { super({ attack: 1, spAttack: 1 }, { selfTarget: true }); }

  apply(p) {
    const n = isSunny(weatherFor(p.ctx.weather, p.user.holdEffect)) ? 2 : 1;
    p.ctx.changeStatStages(p.user, { attack: n, spAttack: n }, { source: p.user, self: true });
    return true;
  }
}
/** A status move changing the target's stats. */
const change = stages => () => [new StatStageChangeAttr(stages)];
const fang = status => () => [
  new StatusEffectAttr(status, { ...secondary, chance: 10 }), new FlinchAttr({ ...secondary, chance: 10 }),
];
const sideMove = (condition, turns, { foe = false } = {}) => () => [onSelf(({ ctx, user }) => (
  ctx.addSideCondition(foe ? other(user.side) : user.side, condition, turns ? { turns } : {}, { source: user })))];
const hazard = (condition, maxLayers) => () => [onSelf(({ ctx, user }) => (
  ctx.addSideCondition(other(user.side), condition, maxLayers ? { layers: 1, maxLayers } : {}, { source: user })))];
const terrain = condition => () => [onSelf(({ ctx, user }) => (
  ctx.addFieldCondition(condition, { turns: user.holdEffect === 'TERRAIN_EXTENDER' ? 8 : 5 }, { source: user })))];
/** Trick Room, Magic Room and Wonder Room: used again, the room goes. */
const room = condition => () => [onSelf(({ ctx, user }) => (ctx.fieldCondition(condition)
  ? ctx.removeFieldCondition(condition) : ctx.addFieldCondition(condition, { turns: 5 }, { source: user })))];
const tagTarget = (tag, state = {}, opts) => () => [new AddTagAttr(tag, { state, ...opts })];
const tagUser = (tag, state = {}) => () => [new AddTagAttr(tag, { selfTarget: true, state })];
export const guard = kind => () => [new ProtectAttr(VOLATILE.PROTECTED, { state: { kind } })];

/** Abilities that can't be replaced, copied or suppressed. */
const FIXED_ABILITIES = new Set([
  'MULTITYPE', 'STANCE_CHANGE', 'SCHOOLING', 'COMATOSE', 'SHIELDS_DOWN', 'DISGUISE', 'RKS_SYSTEM', 'BATTLE_BOND',
  'POWER_CONSTRUCT', 'ICE_FACE', 'GULP_MISSILE', 'ZEN_MODE',
]);
export const UNGIVABLE = new Set([
  ...FIXED_ABILITIES, 'TRACE', 'FORECAST', 'FLOWER_GIFT', 'ILLUSION', 'IMPOSTER', 'POWER_OF_ALCHEMY', 'RECEIVER', 'NEUTRALIZING_GAS', 'HUNGER_SWITCH',
]);
const fixed = b => !b.ability || FIXED_ABILITIES.has(normalizeKey(b.ability));
const newAbility = (key, blockers = []) => () => [onHit(({ ctx, target }) => {
  if (fixed(target) || abilityIs(target, key) || [...blockers, 'TRUANT'].some(k => abilityIs(target, k))) return false;
  ctx.setAbility(target, key);
  ctx.message('acquiredAbility', { pokemon: target, ability: key });
  return true;
})];

const swapStages = keys => () => [onHit(({ ctx, user, target }) => {
  const pick = b => Object.fromEntries(keys.map(k => [k, b.stages[k] ?? 0]));
  const [mine, theirs] = [pick(user), pick(target)];
  ctx.setStatStages(user, theirs);
  ctx.setStatStages(target, mine);
  ctx.message('switchedStatChanges', { pokemon: user });
}, through)];
const splitStats = keys => () => [onHit(({ ctx, user, target, move }) => {
  const mean = Object.fromEntries(keys.map(k => [k, Math.max(1, Math.floor((user.stats[k] + target.stats[k]) / 2))]));
  ctx.setStats(user, mean);
  ctx.setStats(target, mean);
  ctx.message(move.id === 470 ? 'sharedGuard' : 'sharedPower', { pokemon: user });
}, through)];

const heals = (fraction, opts = {}) => () => [new HealAttr(fraction, { selfTarget: false, ...opts })];
/** Heals the target `amount(p)` HP; fails at full HP or under Heal Block. */
const healTarget = amount => onHit(p => {
  const { ctx, user, target } = p;
  if (target.hp >= target.maxHp || target.hasTag(VOLATILE.HEAL_BLOCK)) return false;
  ctx.heal(target, Math.max(1, Math.floor(amount(p))), { cause: 'move', source: user });
  return true;
});

/** Feint and its kin: lifts the target's protection, then hits. */
const breaksProtection = () => onHit(({ ctx, user, target }) => {
  let broke = ctx.removeTag(target, VOLATILE.PROTECTED, { silent: true });
  if (target.side !== user.side) {
    for (const c of [S.WIDE_GUARD, S.QUICK_GUARD, S.CRAFTY_SHIELD, S.MAT_BLOCK]) broke = ctx.removeSideCondition(target.side, c, { silent: true }) || broke;
  }
  if (broke) ctx.message('fellForFeint', { pokemon: target });
  return broke;
}, through);

export const HAZARDS = [S.SPIKES, S.TOXIC_SPIKES, S.STEALTH_ROCK, S.STICKY_WEB];
const SCREENS = [S.REFLECT, S.LIGHT_SCREEN, S.AURORA_VEIL, S.SAFEGUARD, S.MIST];
const clearSide = (ctx, side, list) => list.reduce((n, c) => (ctx.removeSideCondition(side, c) ? n + 1 : n), 0);

const pivot = afterHit(({ ctx, user }) => ctx.pivot(user));
// Moves for several battlers: the engine runs `hit` once for each, so each run only sees to its own target.
const magnetic = stages => () => [onHit(p => (
  (abilityIs(p.target, 'PLUS') || abilityIs(p.target, 'MINUS')) && boost(p, p.target, stages)), through)];
const typeChange = (type, message) => () => [onHit(({ ctx, target }) => {
  if (has(target, type) && (type !== 'WATER' && type !== 'PSYCHIC' || target.types.length === 1)) return false;
  const types = type === 'WATER' || type === 'PSYCHIC' ? [type] : [...target.types, type];
  if (!ctx.setTypes(target, types, { silent: true })) return false;
  ctx.message(message, { pokemon: target, type });
  return true;
})];

const cantBeCalled = new Set([
  102, 118, 119, 68, 165, 166, 168, 182, 194, 197, 203, 214, 243, 264, 266, 270, 271, 274, 289, 343, 46, 18, 144,
  364, 368, 382, 383, 415, 448, 476, 501, 469, 509, 516, 525, 561, 588, 596, 661, 671, 690, 704, 792, 467, 566, 507, 562,
  852, 901, 908, // Silk Trap, Blood Moon, Burning Bulwark
]);

export const STATUS_EFFECTS = {
  // ─── Stat changes ─────────────────────────────────────────────────────────
  USER_SPEED_DOWN_HIT: userStats({ speed: -1 }),
  USER_DEFENSE_DOWN_HIT: userStats({ defense: -1 }),
  USER_DEFENSES_DOWN_HIT: userStats({ defense: -1, spDefense: -1 }),
  V_CREATE: userStats({ defense: -1, spDefense: -1, speed: -1 }),
  HYPERSPACE_FURY: () => [breaksProtection(), afterHit(p => boost(p, p.user, { defense: -1 }))],
  DIAMOND_STORM: gen => [new StatStageChangeAttr({ defense: gen >= 7 ? 2 : 1 }, { selfTarget: true, secondary: true })],
  BULLDOZE: () => [new StatStageChangeAttr({ speed: -1 }, secondary)],
  HONE_CLAWS: raise({ attack: 1, accuracy: 1 }),
  QUIVER_DANCE: raise({ spAttack: 1, spDefense: 1, speed: 1 }),
  COIL: raise({ attack: 1, defense: 1, accuracy: 1 }),
  SHELL_SMASH: raise({ defense: -1, spDefense: -1, attack: 2, spAttack: 2, speed: 2 }),
  SHIFT_GEAR: raise({ attack: 1, speed: 2 }),
  WORK_UP: raise({ attack: 1, spAttack: 1 }),
  DEFENSE_UP_3: raise({ defense: 3 }),
  SPECIAL_ATTACK_UP_3: raise({ spAttack: 3 }),
  GROWTH: () => [new GrowthAttr()],
  NOBLE_ROAR: change({ attack: -1, spAttack: -1 }),
  AROMATIC_MIST: () => [onHit(p => p.target !== p.user && boost(p, p.target, { spDefense: 1 }), through)],
  DECORATE: () => [onHit(p => boost(p, p.target, { attack: 2, spAttack: 2 }))],
  COACHING: () => [onHit(p => p.target !== p.user && boost(p, p.target, { attack: 1, defense: 1 }), through)],
  AUTOTOMIZE: () => [onSelf(p => {
    if (!boost(p, p.user, { speed: 2 })) return false;
    const layers = (p.user.getTag(VOLATILE.AUTOTOMIZED)?.layers ?? 0) + 1;
    if (p.user.weight > 0.1) {
      p.ctx.updateTag(p.user, VOLATILE.AUTOTOMIZED, { layers });
      p.ctx.message('becameNimble', { pokemon: p.user });
    }
    return true;
  })],
  NO_RETREAT: () => [onSelf(p => {
    if (p.user.hasTag(VOLATILE.NO_RETREAT)) return false;
    if (!boost(p, p.user, { attack: 1, defense: 1, spAttack: 1, spDefense: 1, speed: 1 })) return false;
    p.ctx.addTag(p.user, VOLATILE.NO_RETREAT, {}, { silent: true });
    if (!p.user.hasTag(VOLATILE.TRAPPED)) p.ctx.addTag(p.user, VOLATILE.TRAPPED, {}, { silent: true });
    p.ctx.message('noRetreat', { pokemon: p.user });
    return true;
  })],
  CLANGOROUS_SOUL: () => [onSelf(p => {
    const cost = Math.max(1, Math.floor(p.user.maxHp / 3));
    if (p.user.hp <= cost || !boost(p, p.user, { attack: 1, defense: 1, spAttack: 1, spDefense: 1, speed: 1 })) return false;
    p.ctx.damage(p.user, cost, { cause: 'cost', cost: true });
    return true;
  })],
  GEOMANCY: () => [new ChargeAttr(), new StatStageChangeAttr({ spAttack: 2, spDefense: 2, speed: 2 }, { selfTarget: true })],
  METEOR_BEAM: () => [new ChargeAttr({ boost: { spAttack: 1 } })],
  ACUPRESSURE: () => [onHit(p => {
    const open = ['attack', 'defense', 'speed', 'spAttack', 'spDefense', 'accuracy', 'evasion'].filter(k => (p.target.stages[k] ?? 0) < 6);
    if (!open.length) return false;
    return boost(p, p.target, { [open[p.ctx.rng.int(open.length, 'acupressure')]]: 2 });
  })],
  CAPTIVATE: () => [
    needs(({ user, target }) => ['MALE', 'FEMALE'].includes(user.gender) && ['MALE', 'FEMALE'].includes(target.gender)
      && user.gender !== target.gender && !abilityIs(target, 'OBLIVIOUS')),
    new StatStageChangeAttr({ spAttack: -2 }),
  ],
  VENOM_DRENCH: () => [
    needs(({ target }) => hasStatus(target.status, 'POISON') || hasStatus(target.status, 'TOXIC')),
    new StatStageChangeAttr({ attack: -1, spAttack: -1, speed: -1 }),
  ],
  TOXIC_THREAD: () => [onHit(p => {
    const slowed = boost(p, p.target, { speed: -1 }, false);
    return p.ctx.trySetStatus(p.target, STATUS.POISON, { source: p.user, moveType: p.move.type }) || slowed;
  })],
  MAGNETIC_FLUX: magnetic({ defense: 1, spDefense: 1 }),
  GEAR_UP: magnetic({ attack: 1, spAttack: 1 }),
  ROTOTILLER: () => [onHit(p => has(p.target, 'GRASS') && p.ctx.isGrounded(p.target)
    && boost(p, p.target, { attack: 1, spAttack: 1 }), through)],
  FLOWER_SHIELD: () => [onHit(p => has(p.target, 'GRASS') && boost(p, p.target, { defense: 1 }), through)],
  STUFF_CHEEKS: () => [onSelf(p => {
    const { ctx, user } = p;
    if (!/_BERRY$/.test(normalizeKey(user.item ?? '')) || (user.stages.defense ?? 0) >= 6) return false;
    const { item } = user;
    ctx.consumeItem(user);
    ctx.eatBerry(user, item);
    boost(p, user, { defense: 2 });
    return true;
  })],
  TAR_SHOT: () => [onHit(p => {
    const slowed = boost(p, p.target, { speed: -1 }, false);
    const tarred = !p.target.hasTag(VOLATILE.TAR_SHOT) && p.ctx.addTag(p.target, VOLATILE.TAR_SHOT, {}, { source: p.user });
    return tarred || slowed;
  })],
  STRENGTH_SAP: () => [onHit(p => {
    const { ctx, user, target } = p;
    if ((target.stages.attack ?? 0) <= -6) return false;
    const amount = target.staged('attack');
    boost(p, target, { attack: -1 }, false);
    if (abilityIs(target, 'LIQUID_OOZE')) ctx.damage(user, amount, { cause: 'liquidOoze' });
    else if (!user.hasTag(VOLATILE.HEAL_BLOCK)) ctx.heal(user, amount, { cause: 'move', source: user });
    return true;
  })],
  TOPSY_TURVY: () => [onHit(({ ctx, target }) => {
    const turned = Object.entries(target.stages).filter(([, v]) => v !== 0).map(([k, v]) => [k, -v]);
    if (!turned.length) return false;
    ctx.setStatStages(target, Object.fromEntries(turned));
    ctx.message('statChangesReversed', { pokemon: target });
    return true;
  })],
  POWER_SWAP: swapStages(['attack', 'spAttack']),
  GUARD_SWAP: swapStages(['defense', 'spDefense']),
  HEART_SWAP: swapStages(['attack', 'defense', 'spAttack', 'spDefense', 'speed', 'accuracy', 'evasion']),
  POWER_SPLIT: splitStats(['attack', 'spAttack']),
  GUARD_SPLIT: splitStats(['defense', 'spDefense']),
  SPEED_SWAP: () => [onHit(({ ctx, user, target }) => {
    const [a, b] = [user.stats.speed, target.stats.speed];
    ctx.setStats(user, { speed: b });
    ctx.setStats(target, { speed: a });
    ctx.message('switchedSpeed', { pokemon: user });
  }, through)],
  POWER_TRICK: () => [onSelf(({ ctx, user }) => {
    ctx.setStats(user, { attack: user.stats.defense, defense: user.stats.attack });
    if (!ctx.removeTag(user, VOLATILE.POWER_TRICK, { silent: true })) ctx.addTag(user, VOLATILE.POWER_TRICK, {}, { silent: true });
    ctx.message('switchedAttackDefense', { pokemon: user });
  })],
  CLEAR_SMOG: () => [onHit(({ ctx, target }) => {
    if (target.fainted) return false;
    ctx.resetStatStages(target);
    ctx.message('statChangesRemoved', { pokemon: target });
    return true;
  })],
  FREEZY_FROST: () => [afterHit(({ ctx }) => {
    ctx.activeBattlers().forEach(b => ctx.resetStatStages(b));
    ctx.message('eliminatedStats');
  })],
  SPECTRAL_THIEF: () => [stealStats()],
  FELL_STINGER: gen => [afterHit(p => p.targetFainted && boost(p, p.user, { attack: gen >= 7 ? 3 : 2 }))],
  SCALE_SHOT: () => [new MultiHitAttr('2-5'), afterHit(p => boost(p, p.user, { defense: -1, speed: 1 }))],

  // ─── Status conditions ────────────────────────────────────────────────────
  THUNDER_FANG: fang(STATUS.PARALYZE),
  ICE_FANG: fang(STATUS.FREEZE),
  FIRE_FANG: fang(STATUS.BURN),
  SLEEP_HIT: () => [new StatusEffectAttr(STATUS.SLEEP, secondary)],
  FREEZE_SHOCK: () => [new ChargeAttr(), new StatusEffectAttr(STATUS.PARALYZE, secondary)],
  ICE_BURN: () => [new ChargeAttr(), new StatusEffectAttr(STATUS.BURN, secondary)],
  VOLT_TACKLE: () => [new StatusEffectAttr(STATUS.PARALYZE, secondary), new RecoilAttr(1 / 3)],
  FLARE_BLITZ: () => [new StatusEffectAttr(STATUS.BURN, secondary), new RecoilAttr(1 / 3)],
  BURNING_JEALOUSY: () => [onHit(({ ctx, user, target }) => !!target.statsRaisedThisTurn && !target.fainted
    && ctx.trySetStatus(target, STATUS.BURN, { source: user, fromSecondary: true }), secondary)],
  HURRICANE: () => [new ConfuseAttr(secondary)],
  PSYCHO_SHIFT: () => [onHit(({ ctx, user, target }) => {
    if (!user.status || target.status || !ctx.trySetStatus(target, user.status, { source: user })) return false;
    ctx.cureStatus(user);
    return true;
  })],
  PURIFY: () => [onHit(({ ctx, user, target }) => {
    if (!target.status) return false;
    ctx.cureStatus(target);
    if (user.hp < user.maxHp) ctx.heal(user, Math.floor(user.maxHp / 2), { cause: 'move', source: user });
    return true;
  })],
  JUNGLE_HEALING: () => [onHit(({ ctx, user, target }) => {
    const cured = !!target.status && ctx.cureStatus(target);
    if (target.hp >= target.maxHp || target.hasTag(VOLATILE.HEAL_BLOCK)) return !!cured;
    ctx.heal(target, Math.floor(target.maxHp / 4), { cause: 'move', source: user });
    return true;
  }, through)],
  SPARKLING_ARIA: () => [onHit(({ ctx, target }) => !target.fainted && hasStatus(target.status, 'BURN') && ctx.cureStatus(target))],

  // ─── Recoil, drain and healing ────────────────────────────────────────────
  RECOIL_HALF: () => [new RecoilAttr(1 / 2)],
  MIND_BLOWN: () => [halfHpCost()],
  STEEL_BEAM: () => [halfHpCost()],
  ABSORB_MOST: () => [new DrainAttr(3 / 4)],
  ROOST: () => [new HealAttr(1 / 2), onSelf(({ ctx, user }) => {
    if (!has(user, 'FLYING') || user.teraType) return true;
    const types = [...user.types];
    const left = types.filter(t => normalizeKey(t) !== 'FLYING');
    // A pure Flying type is Normal for the turn.
    if (ctx.setTypes(user, left.length ? left : ['NORMAL'], { silent: true })) ctx.addTag(user, VOLATILE.ROOSTING, { types }, { silent: true });
    return true;
  })],
  SHORE_UP: () => [onSelf(({ ctx, user }) => {
    if (user.hp >= user.maxHp) return false;
    const sand = normalizeKey(weatherFor(ctx.weather, user.holdEffect)) === 'SANDSTORM';
    ctx.heal(user, Math.max(1, Math.floor(user.maxHp * (sand ? 2 / 3 : 1 / 2))), { cause: 'move', source: user });
    return true;
  })],
  HEAL_PULSE: () => [healTarget(({ user, target }) => target.maxHp * (abilityIs(user, 'MEGA_LAUNCHER') ? 3 / 4 : 1 / 2))],
  FLORAL_HEALING: () => [healTarget(({ ctx, target }) => target.maxHp * (ctx.fieldTerrain === F.GRASSY_TERRAIN ? 2 / 3 : 1 / 2))],
  LIFE_DEW: () => heals(1 / 4)(),
  POLLEN_PUFF: () => [pollenPuff()],
  HEALING_WISH: () => [healingWish(false)],
  LUNAR_DANCE: () => [healingWish(true)],
  AQUA_RING: tagUser(VOLATILE.AQUA_RING),
  FINAL_GAMBIT: () => finalGambit(),

  // ─── Tags ─────────────────────────────────────────────────────────────────
  MAGNET_RISE: () => [
    needs(({ ctx, user }) => !ctx.fieldCondition(F.GRAVITY) && !user.hasTag(VOLATILE.INGRAIN) && !user.hasTag(VOLATILE.SMACKED_DOWN)),
    new AddTagAttr(VOLATILE.MAGNET_RISE, { selfTarget: true, state: { turns: 5 } }),
  ],
  TELEKINESIS: () => [
    needs(({ ctx, target }) => !ctx.fieldCondition(F.GRAVITY) && !target.hasTag(VOLATILE.INGRAIN) && !target.hasTag(VOLATILE.SMACKED_DOWN)
      && !/^(DIGLETT|DUGTRIO|SANDYGAST|PALOSSAND)/i.test(String(target.species))),
    new AddTagAttr(VOLATILE.TELEKINESIS, { state: { turns: 3 } }),
  ],
  EMBARGO: tagTarget(VOLATILE.EMBARGO, { turns: 5 }),
  HEAL_BLOCK: tagTarget(VOLATILE.HEAL_BLOCK, { turns: 5 }),
  MIRACLE_EYE: () => [onHit(({ ctx, user, target }) => {
    if (target.hasTag(VOLATILE.MIRACLE_EYE)) return false;
    return ctx.addTag(target, VOLATILE.MIRACLE_EYE, {}, { source: user });
  }, through)],
  LASER_FOCUS: () => [onSelf(({ ctx, user }) => {
    ctx.updateTag(user, VOLATILE.LASER_FOCUS, { turns: 2 });
    ctx.message('concentratedIntensely', { pokemon: user });
  })],
  THROAT_CHOP: () => [onHit(({ ctx, target }) => !target.fainted
    && ctx.addTag(target, VOLATILE.THROAT_CHOP, { turns: 2 }, { silent: true }), secondary)],
  OCTOLOCK: () => [
    needs(({ target }) => !has(target, 'GHOST') && !target.hasTag(VOLATILE.OCTOLOCK)),
    onHit(({ ctx, user, target }) => ctx.addTag(target, VOLATILE.OCTOLOCK, { sourceIndex: user.index }, { source: user })),
  ],
  PREVENT_ESCAPE_HIT: () => [onHit(({ ctx, user, target }) => !target.fainted && !has(target, 'GHOST')
    && ctx.addTag(target, VOLATILE.TRAPPED, { sourceIndex: user.index }, { source: user }))],
  JAW_LOCK: () => [onHit(({ ctx, user, target }) => {
    if (target.fainted || user.fainted || target.hasTag(VOLATILE.TRAPPED) || user.hasTag(VOLATILE.TRAPPED)) return false;
    if (has(target, 'GHOST') || has(user, 'GHOST')) return false;
    ctx.addTag(target, VOLATILE.TRAPPED, { sourceIndex: user.index }, { silent: true });
    ctx.addTag(user, VOLATILE.TRAPPED, { sourceIndex: target.index }, { silent: true });
    ctx.message('neitherCanRun');
    return true;
  })],
  SMACK_DOWN: () => [onHit(({ ctx, target }) => {
    if (target.fainted || ctx.isGrounded(target)) return false;
    ctx.removeTag(target, VOLATILE.MAGNET_RISE, { silent: true });
    ctx.removeTag(target, VOLATILE.TELEKINESIS, { silent: true });
    if (target.getTag(VOLATILE.SEMI_INVULNERABLE)?.kind === 'AIR') {
      ctx.removeTag(target, VOLATILE.SEMI_INVULNERABLE, { silent: true });
      ctx.removeTag(target, VOLATILE.CHARGING, { silent: true });
    }
    ctx.addTag(target, VOLATILE.SMACKED_DOWN, {}, { silent: true });
    ctx.message('fellStraightDown', { pokemon: target });
    return true;
  })],
  ELECTRIFY: () => [
    needs(({ target }) => !target.actedThisTurn),
    new AddTagAttr(VOLATILE.ELECTRIFIED),
  ],
  POWDER: tagTarget(VOLATILE.POWDER, {}, { failIfTypes: ['GRASS'] }),

  // ─── Abilities and types ──────────────────────────────────────────────────
  GASTRO_ACID: () => [onHit(({ ctx, user, target }) => !fixed(target) && !target.hasTag(VOLATILE.GASTRO_ACID)
    && ctx.addTag(target, VOLATILE.GASTRO_ACID, {}, { source: user }))],
  WORRY_SEED: newAbility('INSOMNIA'),
  SIMPLE_BEAM: newAbility('SIMPLE'),
  ENTRAINMENT: () => [onHit(({ ctx, user, target }) => {
    if (fixed(target) || !user.ability || UNGIVABLE.has(normalizeKey(user.ability)) || abilityIs(target, 'TRUANT')) return false;
    if (normalizeKey(user.ability) === normalizeKey(target.ability)) return false;
    ctx.setAbility(target, user.ability);
    ctx.message('acquiredAbility', { pokemon: target, ability: user.ability });
    return true;
  })],
  CORE_ENFORCER: () => [onHit(({ ctx, target }) => !target.fainted && target.actedThisTurn && !fixed(target)
    && ctx.addTag(target, VOLATILE.GASTRO_ACID, {}, {}))],
  SOAK: typeChange('WATER', 'transformedIntoType'),
  MAGIC_POWDER: typeChange('PSYCHIC', 'transformedIntoType'),
  TRICK_OR_TREAT: typeChange('GHOST', 'typeAdded'),
  FORESTS_CURSE: typeChange('GRASS', 'typeAdded'),
  REFLECT_TYPE: () => [onHit(({ ctx, user, target }) => {
    if (!target.types.length || !ctx.setTypes(user, target.types, { silent: true })) return false;
    ctx.message('typeBecameSame', { pokemon: user, target });
    return true;
  }, through)],
  BURN_UP: () => [
    needs(({ user }) => has(user, 'FIRE')),
    afterHit(({ ctx, user }) => {
      ctx.setTypes(user, user.types.filter(t => normalizeKey(t) !== 'FIRE'), { silent: true });
      ctx.message('burnedItselfOut', { pokemon: user });
    }),
  ],

  // ─── Items ────────────────────────────────────────────────────────────────
  BUG_BITE: () => [onHit(({ ctx, user, target }) => {
    const { item } = target;
    if (user.fainted || !/_BERRY$/.test(normalizeKey(item ?? '')) || (abilityIs(target, 'STICKY_HOLD') && !target.fainted)) return false;
    ctx.setItem(target, null, {});
    ctx.message('stoleAndAte', { pokemon: user, target, item });
    ctx.eatBerry(user, item);
    return true;
  })],
  INCINERATE: gen => [onHit(({ ctx, target }) => {
    const key = normalizeKey(target.item ?? '');
    if (!/_BERRY$/.test(key) && !(gen >= 6 && /_GEM$/.test(key))) return false;
    if (abilityIs(target, 'STICKY_HOLD')) return false;
    ctx.message('itemBurntUp', { pokemon: target, item: target.item });
    ctx.setItem(target, null, {});
    return true;
  })],
  CORROSIVE_GAS: () => [onHit(({ ctx, user, target }) => {
    if (!target.item || isUntakeableItem(target.item) || abilityIs(target, 'STICKY_HOLD')) return false;
    const { item } = target;
    ctx.setItem(target, null, { knockedOff: true });
    ctx.message('itemCorroded', { pokemon: user, target, item });
    return true;
  })],
  BESTOW: () => [onHit(({ ctx, user, target }) => {
    const { item } = user;
    if (!item || target.item || isUntakeableItem(item)) return false;
    ctx.setItem(user, null, { permanent: true });
    ctx.setItem(target, item, { permanent: true });
    ctx.message('receivedItemFrom', { pokemon: target, target: user, item });
    return true;
  }, through)],
  TEATIME: () => [onHit(({ ctx, target }) => {
    const { item } = target;
    if (!/_BERRY$/.test(normalizeKey(item ?? ''))) return false;
    ctx.consumeItem(target);
    ctx.eatBerry(target, item);
    return true;
  }, through)],
  POLTERGEIST: () => [
    needs(({ ctx, target }) => {
      if (target.item) ctx.message('attackedByItem', { pokemon: target, item: target.item });
      return !!target.item;
    }),
  ],

  // ─── Sides ────────────────────────────────────────────────────────────────
  TAILWIND: gen => sideMove(S.TAILWIND, gen >= 5 ? 4 : 3)(),
  LUCKY_CHANT: sideMove(S.LUCKY_CHANT, 5),
  STEALTH_ROCK: hazard(S.STEALTH_ROCK),
  STICKY_WEB: hazard(S.STICKY_WEB),
  TOXIC_SPIKES: hazard(S.TOXIC_SPIKES, 2),
  AURORA_VEIL: () => [
    needs(({ ctx }) => isIcy(ctx.weather)),
    onSelf(({ ctx, user }) => ctx.addSideCondition(user.side, S.AURORA_VEIL, { turns: screenTurns(user) }, { source: user })),
  ],
  GLITZY_GLOW: () => [afterHit(({ ctx, user }) => ctx.addSideCondition(user.side, S.LIGHT_SCREEN, { turns: screenTurns(user) }, { source: user }))],
  BADDY_BAD: () => [afterHit(({ ctx, user }) => ctx.addSideCondition(user.side, S.REFLECT, { turns: screenTurns(user) }, { source: user }))],
  SAPPY_SEED: () => [onHit(({ ctx, user, target }) => !target.fainted && !has(target, 'GRASS')
    && ctx.addTag(target, VOLATILE.SEEDED, { sourceIndex: user.index }, { source: user }))],
  SPARKLY_SWIRL: () => [new HealBellAttr({ trigger: 'afterMove' })],
  DEFOG: gen => [onHit(({ ctx, user, target }) => {
    const lowered = Object.values(ctx.changeStatStages(target, { evasion: -1 }, { source: user })).some(v => v !== 0);
    let n = clearSide(ctx, target.side, [...SCREENS, ...HAZARDS]);
    if (gen >= 6) n += clearSide(ctx, other(target.side), HAZARDS);
    if (gen >= 8 && ctx.fieldTerrain) n += ctx.removeFieldCondition(ctx.fieldTerrain) ? 1 : 0;
    return lowered || n > 0;
  }, through)],
  COURT_CHANGE: () => [onSelf(({ ctx, user }) => {
    ctx.swapSideConditions([...HAZARDS, ...SCREENS, S.TAILWIND, S.LUCKY_CHANT, S.RAINBOW, S.SEA_OF_FIRE, S.SWAMP]);
    ctx.message('swappedCourt', { pokemon: user });
  })],

  // ─── The field ────────────────────────────────────────────────────────────
  TRICK_ROOM: room(F.TRICK_ROOM),
  MAGIC_ROOM: room(F.MAGIC_ROOM),
  WONDER_ROOM: room(F.WONDER_ROOM),
  GRAVITY: () => [onSelf(({ ctx, user }) => {
    if (!ctx.addFieldCondition(F.GRAVITY, { turns: 5 }, { source: user })) return false;
    for (const b of ctx.activeBattlers()) {
      const flew = [VOLATILE.MAGNET_RISE, VOLATILE.TELEKINESIS].filter(t => ctx.removeTag(b, t, { silent: true })).length;
      const air = b.getTag(VOLATILE.SEMI_INVULNERABLE)?.kind === 'AIR';
      if (air) {
        ctx.removeTag(b, VOLATILE.SEMI_INVULNERABLE, { silent: true });
        ctx.removeTag(b, VOLATILE.CHARGING, { silent: true });
      }
      if (air || flew) ctx.message('gravityGrounded', { pokemon: b });
    }
    return true;
  })],
  ION_DELUGE: () => [onSelf(({ ctx, user }) => ctx.addFieldCondition(F.ION_DELUGE, { turns: 1 }, { source: user }))],
  PLASMA_FISTS: () => [afterHit(({ ctx, user }) => ctx.addFieldCondition(F.ION_DELUGE, { turns: 1 }, { source: user }))],
  FAIRY_LOCK: () => [onSelf(({ ctx, user }) => ctx.addFieldCondition(F.FAIRY_LOCK, { turns: 2 }, { source: user }))],
  ELECTRIC_TERRAIN: terrain(F.ELECTRIC_TERRAIN),
  GRASSY_TERRAIN: terrain(F.GRASSY_TERRAIN),
  MISTY_TERRAIN: terrain(F.MISTY_TERRAIN),
  PSYCHIC_TERRAIN: terrain(F.PSYCHIC_TERRAIN),
  HAPPY_HOUR: () => [onSelf(({ ctx }) => {
    ctx.doublePrize();
    ctx.message('happyHour');
  })],

  // ─── Protection ───────────────────────────────────────────────────────────
  KINGS_SHIELD: guard('KINGS_SHIELD'),
  SPIKY_SHIELD: guard('SPIKY_SHIELD'),
  BANEFUL_BUNKER: guard('BANEFUL_BUNKER'),
  OBSTRUCT: guard('OBSTRUCT'),
  WIDE_GUARD: () => [teamGuard(S.WIDE_GUARD)],
  QUICK_GUARD: () => [teamGuard(S.QUICK_GUARD)],
  CRAFTY_SHIELD: () => [teamGuard(S.CRAFTY_SHIELD, false)],
  MAT_BLOCK: () => [new FirstTurnOnlyAttr(), teamGuard(S.MAT_BLOCK, false)],
  FIRST_TURN_ONLY: () => [new FirstTurnOnlyAttr()],
  FEINT: () => [breaksProtection()],
  SHADOW_FORCE: () => [new ChargeAttr(), breaksProtection()],
  BEAK_BLAST: () => [],
  SHELL_TRAP: () => [needs(({ user }) => !!user.getTag(VOLATILE.SHELL_TRAP)?.sprung, 'shellTrapDidntWork')],

  // ─── Turn order ───────────────────────────────────────────────────────────
  AFTER_YOU: () => [onHit(({ ctx, target }) => {
    if (!ctx.moveNext(target)) return false;
    ctx.message('tookKindOffer', { pokemon: target });
    return true;
  }, through)],
  QUASH: () => [onHit(({ ctx, target }) => {
    if (!ctx.moveLast(target)) return false;
    ctx.message('movePostponed', { pokemon: target });
    return true;
  }, through)],
  INSTRUCT: () => [onHit(({ ctx, user, target }) => {
    if (target.lastMoveId == null || cantBeCalled.has(target.lastMoveId) || getMoveDef(target.lastMoveId, ctx.generation)?.multiTurn) return false;
    if (!ctx.instruct(target)) return false;
    ctx.message('followedInstructions', { pokemon: target, target: user });
    return true;
  }, through)],
  ALLY_SWITCH: () => [onSelf(({ ctx, user }) => ctx.swapWithAlly(user))],
  SUCKER_PUNCH: () => [needs(({ ctx, target }) => {
    const move = ctx.queuedMove(target);
    return !!move && (move.category !== 'STATUS' || move.id === 382);
  })],
  PLEDGE: () => pledge(),

  // ─── Calling other moves ──────────────────────────────────────────────────
  COPYCAT: () => [callMove(({ ctx }) => ctx.memory.lastMove, cantBeCalled)],
  ME_FIRST: () => [callMove(p => {
    const foe = p.ctx.commandTarget(p.user);
    const move = foe && p.ctx.queuedMove(foe);
    if (!move || move.category === 'STATUS') return null;
    p.powerBoost = 1.5;
    return move.id;
  }, cantBeCalled)],

  // ─── Switching ────────────────────────────────────────────────────────────
  HIT_ESCAPE: () => [pivot],
  PARTING_SHOT: () => [
    new StatStageChangeAttr({ attack: -1, spAttack: -1 }),
    pivot,
  ],
  HIT_SWITCH_TARGET: () => [afterHit(({ ctx, target }) => {
    if (target.fainted || target.hasTag(VOLATILE.SUBSTITUTE) || abilityIs(target, 'SUCTION_CUPS') || target.hasTag(VOLATILE.INGRAIN)) return false;
    return !!ctx.forceSwitch(target);
  })],
  FLAME_BURST: () => [onHit(({ ctx, target }) => {
    const burnt = ctx.allies(target).filter(b => !b.fainted && !abilityIs(b, 'MAGIC_GUARD') && ctx.isAdjacent(target, b));
    for (const b of burnt) {
      ctx.message('burstingFlames', { pokemon: b });
      ctx.damage(b, Math.max(1, Math.floor(b.maxHp / 16)), { cause: 'flameBurst' });
    }
    return burnt.length > 0;
  }, through)],
  EERIE_SPELL: () => [onHit(({ ctx, target }) => {
    const slot = target.moveSlots.findIndex(m => m.id === target.lastMoveId);
    if (target.fainted || slot < 0 || !target.moveSlots[slot].pp) return false;
    const lost = ctx.reducePp(target, slot, 3);
    ctx.message('reducedPp', { pokemon: target, move: target.lastMoveId, amount: lost });
    return lost > 0;
  }, secondary)],
  SNIPE_SHOT: () => [],
  MISTY_EXPLOSION: () => mistyExplosion(),
  SKY_DROP: () => skyDrop(),
  METAL_BURST: () => metalBurst(),
};

const screenTurns = user => (user.holdEffect === 'LIGHT_CLAY' ? 8 : 5);
