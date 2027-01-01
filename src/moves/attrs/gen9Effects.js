import { STATUS } from '../../status.js';
import { VOLATILE } from '../../volatile.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import { FIELD_CONDITION } from '../../fieldConditions.js';
import { isRainy, weatherFor, weatherTurns, WEATHER } from '../../weather.js';
import { abilityIs, hasStatus, normalizeKey } from '../../mechanics/util.js';
import { abilityPriority } from '../../mechanics/turnOrder.js';
import { STELLAR } from '../../mechanics/tera.js';
import AddTagAttr from './AddTagAttr.js';
import ChargeAttr from './ChargeAttr.js';
import ConfuseAttr from './ConfuseAttr.js';
import DrainAttr from './DrainAttr.js';
import FlinchAttr from './FlinchAttr.js';
import MultiHitAttr from './MultiHitAttr.js';
import StatStageChangeAttr from './StatStageChangeAttr.js';
import StatusEffectAttr from './StatusEffectAttr.js';
import { BrickBreakAttr } from './powerAttrs.js';
import { CrashOnMissAttr, PayDayAttr, RapidSpinAttr } from './moveRuleAttrs.js';
import EffectAttr, { afterHit, calcMods, needs, onHit, onSelf, power } from './EffectAttr.js';
import { boost, guard, has, HAZARDS, other, raise, STATUS_EFFECTS, UNGIVABLE, userStats } from './modernStatusEffects.js';
import { ratio } from './modernPowerEffects.js';

// ─── Gen 9 and Legends: Arceus moves with effects of their own ──────────────
// Legends: Arceus moves follow their Scarlet / Violet versions.

const secondary = { secondary: true };
const through = { throughSubstitute: true };
const poisoned = b => hasStatus(b.status, 'POISON') || hasStatus(b.status, 'TOXIC');

/** The Forces of Nature's storms: a secondary effect, and no accuracy check in rain. */
const storm = effect => () => [
  effect(),
  new EffectAttr('accuracy', p => {
    if (isRainy(weatherFor(p.ctx.weather, p.target.holdEffect))) p.accuracy = null;
    return true;
  }, { ...through }),
];

/** Stone Axe, Ceaseless Edge: the hit leaves an entry hazard on the foe's side. */
const layHazard = (condition, state = {}) => () => [afterHit(({ ctx, user }) => (
  ctx.addSideCondition(other(user.side), condition, state, { source: user })))];

/** Physical when the user's Attack, stages counted, is above its Sp. Atk. */
const betterSide = user => (user.staged('attack') > user.staged('spAttack') ? { physical: true } : {});

/** Ivy Cudgel's type by Ogerpon's mask. */
const MASK_TYPE = { WELLSPRING_MASK: 'WATER', HEARTHFLAME_MASK: 'FIRE', CORNERSTONE_MASK: 'ROCK' };
const isTerapagos = user => normalizeKey(user.species).startsWith('TERAPAGOS');

/**
 * The type a Gen 9 move takes from its user, or null when it keeps its own: Tera Blast (the Tera type), Raging Bull
 * (Paldean Tauros's breed), Ivy Cudgel (Ogerpon's mask) and Tera Starstorm (Stellar Terapagos).
 * @param {number} moveId
 * @param {{species:string, types:string[], item?:string|null, teraType?:string|null}} user
 */
export function userMoveType(moveId, user) {
  if (moveId === 851) return user.teraType ? normalizeKey(user.teraType) : null;
  if (moveId === 904 && normalizeKey(user.species).startsWith('OGERPON')) return MASK_TYPE[normalizeKey(user.item ?? '')] ?? null;
  if (moveId === 873 && normalizeKey(user.species).startsWith('TAUROS')) {
    const types = (user.teraType ? user.baseTypes ?? user.types : user.types).map(normalizeKey);
    return ['FIRE', 'WATER', 'FIGHTING'].find(t => types.includes(t)) ?? null;
  }
  if (moveId === 906 && isTerapagos(user) && normalizeKey(user.teraType ?? '') === STELLAR) return STELLAR;
  return null;
}
const takesUserType = () => power(p => { p.moveType = userMoveType(p.move.id, p.user) ?? p.moveType; });

/** Population Bomb: up to ten hits, each with its own accuracy roll (none after the first with Skill Link). */
class PopulationBombAttr extends MultiHitAttr {
  constructor() { super(10); }

  apply(p) {
    p.accuracyEachHit = !abilityIs(p.user, 'SKILL_LINK');
    return super.apply(p);
  }
}

/** Half the user's HP as the price of a status move; the user must have more than that left. */
const halfHp = user => Math.max(1, Math.floor(user.maxHp / 2));

export const GEN9_EFFECTS = {
  // ─── Status ───────────────────────────────────────────────────────────────
  DIRE_CLAW: () => [onHit(({ ctx, user, target }) => {
    const status = [STATUS.POISON, STATUS.PARALYZE, STATUS.SLEEP][ctx.rng.int(3, 'direClaw')];
    return ctx.trySetStatus(target, status, { source: user, fromSecondary: true });
  }, secondary)],
  BARB_BARRAGE: () => [
    power(p => (poisoned(p.target) ? p.power * 2 : p.power)),
    new StatusEffectAttr(STATUS.POISON, secondary),
  ],
  INFERNAL_PARADE: () => [
    power(p => (hasStatus(p.target.status) ? p.power * 2 : p.power)),
    new StatusEffectAttr(STATUS.BURN, secondary),
  ],
  MATCHA_GOTCHA: () => [new DrainAttr(1 / 2), new StatusEffectAttr(STATUS.BURN, secondary)],
  MORTAL_SPIN: () => [new RapidSpinAttr({ speed: false }), new StatusEffectAttr(STATUS.POISON, secondary)],
  BLEAKWIND_STORM: storm(() => new StatStageChangeAttr({ speed: -1 }, secondary)),
  WILDBOLT_STORM: storm(() => new StatusEffectAttr(STATUS.PARALYZE, secondary)),
  SANDSEAR_STORM: storm(() => new StatusEffectAttr(STATUS.BURN, secondary)),
  AXE_KICK: () => [new ConfuseAttr(secondary), new CrashOnMissAttr()],
  ALLURING_VOICE: () => [onHit(({ ctx, user, target }) => (
    target.statsRaisedThisTurn && ctx.addTag(target, VOLATILE.CONFUSED, {}, { source: user, fromSecondary: true })), secondary)],
  PSYCHIC_NOISE: () => [onHit(({ ctx, user, target }) => (
    !target.hasTag(VOLATILE.HEAL_BLOCK) && ctx.addTag(target, VOLATILE.HEAL_BLOCK, { turns: 2 }, { source: user, fromSecondary: true })), secondary)],
  SALT_CURE: () => [onHit(({ ctx, user, target }) => (
    !target.fainted && !target.hasTag(VOLATILE.SALT_CURED) && ctx.addTag(target, VOLATILE.SALT_CURED, {}, { source: user })), secondary)],
  SYRUP_BOMB: () => [onHit(({ ctx, user, target }) => (
    !target.fainted && !target.hasTag(VOLATILE.SYRUP_BOMB)
    && ctx.addTag(target, VOLATILE.SYRUP_BOMB, { turns: 3, sourceIndex: user.index }, { source: user })), secondary)],

  // ─── Stats ────────────────────────────────────────────────────────────────
  TRIPLE_ARROWS: () => [
    new StatStageChangeAttr({ defense: -1 }, { ...secondary, chance: 50 }),
    new FlinchAttr({ ...secondary, chance: 30 }),
  ],
  VICTORY_DANCE: raise({ attack: 1, defense: 1, speed: 1 }),
  TAKE_HEART: () => [onSelf(p => {
    const cured = !!p.user.status && !!p.ctx.cureStatus(p.user);
    return boost(p, p.user, { spAttack: 1, spDefense: 1 }) || cured;
  })],
  SPICY_EXTRACT: () => [new StatStageChangeAttr({ attack: 2, defense: -2 })],
  USER_SPEED_DOWN_2_HIT: userStats({ speed: -2 }),
  MAKE_IT_RAIN: () => [
    afterHit(p => new PayDayAttr().apply(p)),
    afterHit(p => boost(p, p.user, { spAttack: -1 })),
  ],
  FILLET_AWAY: () => [onSelf(p => {
    const cost = halfHp(p.user);
    if (p.user.hp <= cost || !boost(p, p.user, { attack: 2, spAttack: 2, speed: 2 })) return false;
    p.ctx.damage(p.user, cost, { cause: 'cost', cost: true });
    return true;
  })],
  // Order Up's boost needs Tatsugiri's Commander, an ability with no double-battle partner here: a plain hit.
  ORDER_UP: () => [],
  DRAGON_CHEER: () => [onHit(({ ctx, user, target }) => {
    if (target.hasTag(VOLATILE.FOCUS_ENERGY) || target.hasTag(VOLATILE.DRAGON_CHEER)) return false;
    return ctx.addTag(target, VOLATILE.DRAGON_CHEER, { stages: has(target, 'DRAGON') ? 2 : 1 }, { source: user });
  }, through)],

  // ─── Power, type and damage ───────────────────────────────────────────────
  LAST_RESPECTS: () => [power(p => 50 * (1 + Math.min(100, p.ctx.faintCount(p.user))))],
  RAGE_FIST: () => [power(p => Math.min(350, 50 * (1 + p.user.timesHit)))],
  HARD_PRESS: () => [power(p => ratio(p, 100))],
  FICKLE_BEAM: () => [power(p => {
    if (p.ctx.rng.int(100, 'fickleBeam') >= 30) return p.power;
    p.ctx.message('goingAllOut', { pokemon: p.user });
    return p.power * 2;
  })],
  PSYBLADE: () => [power(p => (p.ctx.fieldTerrain === FIELD_CONDITION.ELECTRIC_TERRAIN ? p.power * 1.5 : p.power))],
  HYDRO_STEAM: () => [calcMods({ sunBoosts: true })],
  COLLISION_COURSE: () => [calcMods({ superEffectiveBoost: true })],
  TERA_BLAST: () => [
    takesUserType(),
    power(p => (normalizeKey(p.user.teraType ?? '') === STELLAR ? 100 : p.power)),
    calcMods(({ user }) => (user.teraType ? betterSide(user) : {})),
    afterHit(p => normalizeKey(p.user.teraType ?? '') === STELLAR && boost(p, p.user, { attack: -1, spAttack: -1 })),
  ],
  TERA_STARSTORM: () => [takesUserType(), calcMods(({ user }) => (userMoveType(906, user) ? betterSide(user) : {}))],
  IVY_CUDGEL: () => [takesUserType()],
  RAGING_BULL: () => [takesUserType(), new BrickBreakAttr()],
  ELECTRO_SHOT: () => [new ChargeAttr({ boost: { spAttack: 1 }, rainSkips: true })],
  POPULATION_BOMB: () => [new PopulationBombAttr()],

  // ─── What the hit costs or leaves behind ──────────────────────────────────
  CHLOROBLAST: () => [afterHit(({ ctx, user }) => {
    if (abilityIs(user, 'ROCK_HEAD') || abilityIs(user, 'MAGIC_GUARD')) return false;
    ctx.damage(user, Math.ceil(user.maxHp / 2), { cause: 'recoil' });
    return true;
  })],
  DOUBLE_SHOCK: () => [
    needs(({ user }) => has(user, 'ELECTRIC')),
    afterHit(({ ctx, user }) => {
      if (!ctx.setTypes(user, user.types.filter(t => normalizeKey(t) !== 'ELECTRIC'), { silent: true })) return false;
      ctx.message('usedUpElectricity', { pokemon: user });
      return true;
    }),
  ],
  GLAIVE_RUSH: () => [afterHit(({ ctx, user }) => ctx.addTag(user, VOLATILE.GLAIVE_RUSH, {}, { source: user, silent: true }))],
  STONE_AXE: layHazard(SIDE_CONDITION.STEALTH_ROCK),
  CEASELESS_EDGE: layHazard(SIDE_CONDITION.SPIKES, { layers: 1, maxLayers: 3 }),
  ICE_SPINNER: () => [afterHit(({ ctx }) => !!ctx.fieldTerrain && ctx.removeFieldCondition(ctx.fieldTerrain))],
  UPPER_HAND: () => [
    // Only against a damaging move with raised priority that is still to come.
    needs(({ ctx, target }) => {
      const move = ctx.queuedMove(target);
      return !!move && move.category !== 'STATUS' && (move.priority ?? 0) + abilityPriority([target.ability, target.passive].filter(Boolean), move) > 0;
    }),
    new FlinchAttr(secondary),
  ],

  // ─── Healing, the party and the field ─────────────────────────────────────
  LUNAR_BLESSING: STATUS_EFFECTS.JUNGLE_HEALING,
  REVIVAL_BLESSING: () => [onSelf(({ ctx, user }) => ctx.revivalBlessing(user))],
  SHED_TAIL: () => [onSelf(({ ctx, user }) => {
    const cost = Math.ceil(user.maxHp / 2);
    if (user.hasTag(VOLATILE.SUBSTITUTE)) {
      ctx.message('hasSubstitute', { pokemon: user });
      return true;
    }
    if (user.hp <= cost || !ctx.hasReplacement(user)) return false;
    ctx.damage(user, cost, { cause: 'cost', cost: true });
    ctx.addTag(user, VOLATILE.SUBSTITUTE, { hp: Math.max(1, Math.floor(user.maxHp / 4)) }, { source: user, silent: true });
    ctx.message('shedTail', { pokemon: user });
    return ctx.shedTail(user);
  })],
  CHILLY_RECEPTION: () => [onSelf(({ ctx, user }) => {
    const snowed = ctx.setWeather(WEATHER.SNOW, { turns: weatherTurns(WEATHER.SNOW, user.holdEffect), source: user });
    return ctx.pivot(user) || snowed;
  })],
  SNOWSCAPE: () => [onSelf(({ ctx, user }) => (
    ctx.setWeather(WEATHER.SNOW, { turns: weatherTurns(WEATHER.SNOW, user.holdEffect), source: user })))],
  TIDY_UP: () => [onSelf(p => {
    const { ctx } = p;
    let tidied = false;
    for (const b of ctx.activeBattlers()) tidied = ctx.removeTag(b, VOLATILE.SUBSTITUTE, { silent: true }) || tidied;
    for (const side of ['player', 'enemy']) for (const c of HAZARDS) tidied = ctx.removeSideCondition(side, c) || tidied;
    if (tidied) ctx.message('tidyingUp');
    return boost(p, p.user, { attack: 1, speed: 1 }) || !!tidied;
  })],
  DOODLE: () => [onHit(({ ctx, user, target }) => {
    const key = target.ability && normalizeKey(target.ability);
    if (!key || UNGIVABLE.has(key)) return false;
    const takers = [user, ...ctx.allies(user)].filter(b => b.ability && !UNGIVABLE.has(normalizeKey(b.ability)) && !abilityIs(b, key));
    for (const b of takers) {
      ctx.setAbility(b, key);
      ctx.message('acquiredAbility', { pokemon: b, ability: key });
    }
    return takers.length > 0;
  }, through)],

  // ─── Protection ───────────────────────────────────────────────────────────
  SILK_TRAP: guard('SILK_TRAP'),
  BURNING_BULWARK: guard('BURNING_BULWARK'),
};
