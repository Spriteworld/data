import { hasStatus, normalizeKey, genNumber } from '../../mechanics/util.js';
import { FIELD_CONDITION } from '../../fieldConditions.js';
import { battlerWeight } from './powerAttrs.js';
import { calcMods, needs, onSelf, power, afterHit } from './EffectAttr.js';
import { naturalGift, flingPower } from '../../items/throwables.js';
import MultiHitAttr from './MultiHitAttr.js';
import StatusEffectAttr from './StatusEffectAttr.js';
import StatStageChangeAttr from './StatStageChangeAttr.js';
import FlinchAttr from './FlinchAttr.js';
import { STATUS } from '../../status.js';

// ─── Gen 4+ moves whose power, type or damage formula changes ───────────────
// Numbers follow pokeemerald-expansion CalcMoveBasePower / battle_util.c.

const T = FIELD_CONDITION;
export const ratio = (p, max) => Math.floor(max * p.target.hp / p.target.maxHp);
const raised = b => Object.values(b.stages).reduce((n, v) => n + Math.max(0, v), 0);
const doubledIf = test => () => [power(p => (test(p) ? p.power * 2 : p.power))];
const poisoned = b => hasStatus(b.status, 'POISON') || hasStatus(b.status, 'TOXIC');
/** The user stands in `terrain`. */
const inTerrain = (p, terrain) => p.ctx.fieldTerrain === terrain && p.ctx.isGrounded(p.user);

/** Plates, Drives and Memories: the type of Judgment, Techno Blast and Multi-Attack. */
const PLATE = {
  FLAME: 'FIRE', SPLASH: 'WATER', ZAP: 'ELECTRIC', MEADOW: 'GRASS', ICICLE: 'ICE', FIST: 'FIGHTING', TOXIC: 'POISON',
  EARTH: 'GROUND', SKY: 'FLYING', MIND: 'PSYCHIC', INSECT: 'BUG', STONE: 'ROCK', SPOOKY: 'GHOST', DRACO: 'DRAGON',
  DREAD: 'DARK', IRON: 'STEEL', PIXIE: 'FAIRY',
};
const DRIVE = { DOUSE: 'WATER', SHOCK: 'ELECTRIC', BURN: 'FIRE', CHILL: 'ICE' };
export function itemMoveType(moveId, item) {
  const [, name, kind] = /^(.*)_(PLATE|DRIVE|MEMORY)$/.exec(normalizeKey(item ?? '')) ?? [];
  if (moveId === 449 && kind === 'PLATE') return PLATE[name] ?? null;
  if (moveId === 546 && kind === 'DRIVE') return DRIVE[name] ?? null;
  if (moveId === 718 && kind === 'MEMORY') return name;
  return null;
}

const ratioPower = (r, steps) => (steps.find(([min]) => r >= min) ?? steps[steps.length - 1])[1];

export const POWER_EFFECTS = {
  IGNORE_DEFENSE_STAGES: () => [calcMods({ ignoreDefenseStages: true })],
  IGNORE_ABILITY: () => [calcMods({ ignoreAbility: true })],
  PSYSHOCK: () => [calcMods({ defenseStat: 'defense' })],
  FOUL_PLAY: () => [calcMods({ targetAttack: true })],
  BODY_PRESS: () => [calcMods({ attackStat: 'defense' })],
  FLYING_PRESS: () => [calcMods({ extraType: 'FLYING' })],
  FREEZE_DRY: () => [calcMods({ superEffectiveOn: 'WATER' }), new StatusEffectAttr(STATUS.FREEZE, { secondary: true })],
  THOUSAND_ARROWS: () => [calcMods({ hitsAirborne: true })],
  PHOTON_GEYSER: () => [calcMods(({ user }) => ({
    ignoreAbility: true, ...(user.staged('attack') > user.staged('spAttack') ? { physical: true } : {}),
  }))],
  SHELL_SIDE_ARM: () => [
    calcMods(({ user, target }) => (user.staged('attack') * target.staged('spDefense') > user.staged('spAttack') * target.staged('defense')
      ? { physical: true } : {})),
    new StatusEffectAttr(STATUS.POISON, { secondary: true }),
  ],

  // ─── Speed, weight and HP ─────────────────────────────────────────────────
  GYRO_BALL: () => [power(({ ctx, user, target }) => Math.min(150, Math.floor(25 * ctx.speedOf(target) / Math.max(1, ctx.speedOf(user))) + 1))],
  ELECTRO_BALL: () => [power(({ ctx, user, target }) => ratioPower(
    Math.floor(ctx.speedOf(user) / Math.max(1, ctx.speedOf(target))), [[4, 150], [3, 120], [2, 80], [1, 60], [0, 40]]))],
  HEAT_CRASH: () => [power(({ user, target }) => ratioPower(
    battlerWeight(user) / Math.max(0.1, battlerWeight(target, user)), [[5, 120], [4, 100], [3, 80], [2, 60], [0, 40]]))],
  BRINE: doubledIf(({ target }) => target.hp * 2 <= target.maxHp),
  TARGET_HP_POWER: () => [power(p => (p.move.id === 378 && genNumber(p.ctx.generation) === 4 ? 1 : 0) + ratio(p, 120))],
  TRUMP_CARD: () => [power(({ user, move }) => {
    // The PP left after this use.
    const pp = user.moveSlots.find(m => m.id === move.id)?.pp ?? 5;
    return [200, 80, 60, 50][pp] ?? 40;
  })],

  // ─── Status and stat changes ──────────────────────────────────────────────
  WAKE_UP_SLAP: () => [
    power(p => (hasStatus(p.target.status, 'SLEEP') && !p.behindSubstitute ? p.power * 2 : p.power)),
    afterHit(({ ctx, target }) => !target.fainted && hasStatus(target.status, 'SLEEP') && ctx.cureStatus(target)),
  ],
  VENOSHOCK: doubledIf(({ target }) => poisoned(target)),
  HEX: doubledIf(({ target }) => !!target.status),
  PUNISHMENT: () => [power(({ target }) => Math.min(200, 60 + 20 * raised(target)))],
  STORED_POWER: () => [power(p => p.power + 20 * raised(p.user))],
  LASH_OUT: doubledIf(({ user }) => user.statsLoweredThisTurn),

  // ─── What happened earlier ────────────────────────────────────────────────
  PAYBACK: () => [power(p => (p.target.actedThisTurn || (genNumber(p.ctx.generation) === 4 && p.target.switchedInThisTurn) ? p.power * 2 : p.power))],
  BOLT_BEAK: doubledIf(({ target }) => !target.actedThisTurn || target.switchedInThisTurn),
  ASSURANCE: doubledIf(({ target }) => target.damagedThisTurn),
  STOMPING_TANTRUM: doubledIf(({ user }) => user.lastMoveFailed),
  RETALIATE: doubledIf(({ ctx, user }) => ctx.memory[`fainted:${user.side}`] === ctx.turnNumber - 1),
  FUSION_COMBO: () => [
    power(p => {
      const last = p.ctx.memory.fusion;
      return last?.turn === p.ctx.turnNumber && last.moveId !== p.move.id ? p.power * 2 : p.power;
    }),
    afterHit(({ ctx, move }) => { ctx.memory.fusion = { turn: ctx.turnNumber, moveId: move.id }; }),
  ],
  ECHOED_VOICE: () => [power(({ ctx }) => {
    const now = ctx.turnNumber;
    const echo = ctx.memory.echo;
    const count = echo?.turn === now ? echo.count : echo?.turn === now - 1 ? Math.min(5, echo.count + 1) : 1;
    ctx.memory.echo = { turn: now, count };
    return 40 * count;
  })],
  ROUND: () => [
    power(p => (p.ctx.memory.round === p.ctx.turnNumber ? p.power * 2 : p.power)),
    afterHit(({ ctx, user, move }) => { ctx.memory.round = ctx.turnNumber; ctx.moveUp(user, move.id); }),
  ],
  LAST_RESORT: () => [needs(({ user, move }) => user.moveIds.length > 1 && user.moveIds.includes(move.id)
    && user.moveIds.every(id => id === move.id || user.usedMoveIds.includes(id)))],
  BELCH: () => [needs(({ user }) => user.ateBerry)],

  // ─── Items ────────────────────────────────────────────────────────────────
  ACROBATICS: doubledIf(({ user }) => !user.item),
  ITEM_TYPE: () => [power(p => { p.moveType = itemMoveType(p.move.id, p.user.item) ?? p.moveType; })],
  NATURAL_GIFT: () => [
    needs(({ ctx, user }) => !!user.holdEffect && !!naturalGift(user.item, ctx.generation)),
    power(p => {
      const gift = naturalGift(p.user.item, p.ctx.generation);
      if (!gift) return p.power;
      p.moveType = gift.type;
      return gift.power;
    }),
    onSelf(({ ctx, user }) => ctx.consumeItem(user, { eaten: false })),
  ],
  FLING: () => [
    needs(({ user }) => !!user.item && !!user.canUseItem && !!flingPower(user.item)),
    power(p => {
      if (!p.state.flung) p.ctx.message('flungItem', { pokemon: p.user, item: p.user.item });
      p.state.flung ??= p.user.item;
      return flingPower(p.state.flung) || p.power;
    }),
    onSelf(({ ctx, user, target, state, behindSubstitute }) => {
      const item = state.flung ?? user.item;
      ctx.consumeItem(user, { eaten: false });
      if (!behindSubstitute && !target.fainted) flingEffect(ctx, user, target, item);
    }),
  ],

  // ─── Type ─────────────────────────────────────────────────────────────────
  REVELATION_DANCE: () => [power(p => { p.moveType = p.user.types[0] ?? p.moveType; })],
  AURA_WHEEL: () => [
    power(p => { if (/hangry/i.test(String(p.user.form ?? ''))) p.moveType = 'DARK'; }),
    afterHit(({ ctx, user }) => ctx.changeStatStages(user, { speed: 1 }, { source: user, self: true })),
  ],
  SYNCHRONOISE: () => [needs(({ user, target }) => user.types.some(t => target.types.includes(t)))],

  // ─── Terrain ──────────────────────────────────────────────────────────────
  EXPANDING_FORCE: () => [power(p => (inTerrain(p, T.PSYCHIC_TERRAIN) ? p.power * 1.5 : p.power))],
  RISING_VOLTAGE: () => [power(p => (p.ctx.fieldTerrain === T.ELECTRIC_TERRAIN && p.ctx.isGrounded(p.target) ? p.power * 2 : p.power))],
  TERRAIN_PULSE: () => [power(p => {
    const type = p.ctx.isGrounded(p.user) && {
      [T.ELECTRIC_TERRAIN]: 'ELECTRIC', [T.GRASSY_TERRAIN]: 'GRASS', [T.MISTY_TERRAIN]: 'FAIRY', [T.PSYCHIC_TERRAIN]: 'PSYCHIC',
    }[p.ctx.fieldTerrain];
    if (!type) return p.power;
    p.moveType = type;
    return p.power * 2;
  })],
  GRASSY_GLIDE: () => [],
  STEEL_ROLLER: () => [
    needs(({ ctx }) => !!ctx.fieldTerrain),
    afterHit(({ ctx }) => ctx.removeFieldCondition(ctx.fieldTerrain)),
  ],
  GRAV_APPLE: () => [
    new StatStageChangeAttr({ defense: -1 }, { secondary: true }),
    power(p => (p.ctx.fieldCondition(T.GRAVITY) ? p.power * 1.5 : p.power)),
  ],

  // ─── Several hits ─────────────────────────────────────────────────────────
  DOUBLE_IRON_BASH: () => [new MultiHitAttr(2), new FlinchAttr({ secondary: true })],
};

/** What a thrown item does to the target it hit (pokeemerald-expansion TryFlingHoldEffect). */
function flingEffect(ctx, user, target, item) {
  const key = normalizeKey(item);
  const status = { FLAME_ORB: STATUS.BURN, TOXIC_ORB: STATUS.TOXIC, POISON_BARB: STATUS.POISON, LIGHT_BALL: STATUS.PARALYZE }[key];
  if (status) ctx.trySetStatus(target, status, { source: user, fromSecondary: true });
  else if (key === 'KINGS_ROCK' || key === 'RAZOR_FANG') ctx.addTag(target, 'FLINCHED', {}, { source: user, silent: true });
  else if (key === 'WHITE_HERB') {
    const low = Object.entries(target.stages).filter(([, v]) => v < 0).map(([k]) => [k, 0]);
    if (low.length) ctx.setStatStages(target, Object.fromEntries(low));
  } else if (key === 'MENTAL_HERB') ctx.removeTag(target, 'INFATUATED');
  else if (key.endsWith('_BERRY')) ctx.eatBerry(target, item);
}

