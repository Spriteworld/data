import { VOLATILE } from '../../volatile.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import { FIELD_CONDITION } from '../../fieldConditions.js';
import { genNumber, normalizeKey } from '../../mechanics/util.js';
import { PROTECT_STREAK } from './ProtectAttr.js';
import ExplodeAttr from './ExplodeAttr.js';
import EffectAttr, { afterHit, needs, onSelf, power } from './EffectAttr.js';

// ─── Longer effects used by modernStatusEffects.js ──────────────────────────

/** Mind Blown and Steel Beam: half the user's max HP, whether or not the move hit. */
export const halfHpCost = () => new EffectAttr('afterMove', ({ ctx, user }) => {
  if (user.fainted) return false;
  ctx.damage(user, Math.ceil(user.maxHp / 2), { cause: 'recoil' });
  return true;
}, { selfTarget: true });

/** Final Gambit: damage equal to the user's HP; the user faints when it hits. */
export const finalGambit = () => [
  new EffectAttr('damage', p => { p.fixedDamage = p.user.hp; }, { throughSubstitute: true }),
  afterHit(({ ctx, user }) => { ctx.damage(user, user.hp, { cause: 'explosion' }); }),
];

/** Misty Explosion: stronger from a user standing in Misty Terrain. */
export const mistyExplosion = () => [
  power(p => (p.ctx.fieldTerrain === FIELD_CONDITION.MISTY_TERRAIN && p.ctx.isGrounded(p.user) ? p.power * 1.5 : p.power)),
  new ExplodeAttr(),
];

/** Spectral Thief: takes the target's raised stats before the damage. */
export const stealStats = () => new EffectAttr('power', ({ ctx, user, target }) => {
  const raised = Object.entries(target.stages).filter(([, v]) => v > 0);
  if (!raised.length) return false;
  ctx.setStatStages(target, Object.fromEntries(raised.map(([k]) => [k, 0])));
  ctx.changeStatStages(user, Object.fromEntries(raised), { source: user, self: true });
  ctx.message('stoleStats', { pokemon: user });
  return true;
});

/** Pollen Puff: heals an ally instead of hitting it. */
export const pollenPuff = () => new EffectAttr('use', p => {
  const { ctx, user, target } = p;
  if (target.side !== user.side) return false;
  p.handled = true;
  if (target.hp >= target.maxHp || target.hasTag(VOLATILE.HEAL_BLOCK)) p.fail = true;
  else ctx.heal(target, Math.max(1, Math.floor(target.maxHp / 2)), { cause: 'move', source: user });
  return true;
}, { throughSubstitute: true });

/** Healing Wish / Lunar Dance: the user faints and whoever takes its place is healed (Lunar Dance: PP too). */
export const healingWish = pp => onSelf(({ ctx, user }) => {
  if (!ctx.hasReplacement(user)) return false;
  ctx.addSlotEffect(user.index, SIDE_CONDITION.HEALING_WISH, { pp }, { source: user });
  ctx.damage(user, user.hp, { cause: 'explosion' });
  return true;
});

/** Wide Guard, Quick Guard, Crafty Shield and Mat Block: the side is guarded until the turn ends. */
export const teamGuard = (condition, streak = true) => onSelf(p => {
  const { ctx, user } = p;
  if (p.lastToMove) return false;
  const count = user.getTag(PROTECT_STREAK)?.count ?? 0;
  // Gen 5: Wide Guard and Quick Guard share Protect's falling odds; later they only add to them.
  if (streak && count > 0 && genNumber(ctx.generation) === 5
    && ctx.rng.int(65536, 'protect') > Math.floor(65535 / 2 ** Math.min(count, 8))) {
    ctx.updateTag(user, PROTECT_STREAK, null);
    return false;
  }
  if (!ctx.addSideCondition(user.side, condition, { turns: 1 }, { source: user })) return false;
  if (streak) ctx.updateTag(user, PROTECT_STREAK, { count: count + 1 });
  return true;
});

/** Copycat and Me First: `pick(p)` gives the move id to use, or null. */
export const callMove = (pick, banned) => new EffectAttr('call', p => {
  const id = pick(p);
  if (id == null || banned.has(id)) {
    p.fail = true;
    return false;
  }
  p.callMove = id;
  return true;
}, { selfTarget: true });

/** Metal Burst: 1.5× the last hit the user took this turn, back at whoever dealt it. */
export const metalBurst = () => [
  needs(p => {
    const { last = 0, lastBy } = p.user.turnDamage ?? {};
    const source = lastBy == null ? null : p.ctx.battler(lastBy);
    p.state.burst = source && !source.fainted && source.side !== p.user.side ? last : 0;
    return p.state.burst > 0;
  }),
  new EffectAttr('damage', p => { p.fixedDamage = Math.max(1, Math.floor(p.state.burst * 1.5)); }, { throughSubstitute: true }),
];

/** Sky Drop: carries the target up on the first turn, drops it on the second. */
export const skyDrop = () => [new EffectAttr('charge', p => {
  const { ctx, user, move } = p;
  if (user.hasTag(VOLATILE.CHARGING)) {
    const held = user.getTag(VOLATILE.CHARGING).targetIndex;
    ctx.removeTag(user, VOLATILE.CHARGING, { silent: true });
    ctx.removeTag(user, VOLATILE.SEMI_INVULNERABLE, { silent: true });
    ctx.releaseSkyDrop(ctx.battler(held));
    return false;
  }
  const target = ctx.commandTarget(user);
  if (!target || target.fainted || target.side === user.side || target.hasTag(VOLATILE.SUBSTITUTE) || target.hasTag(VOLATILE.SEMI_INVULNERABLE)
    || (genNumber(ctx.generation) >= 6 && target.weight >= 200) || ctx.fieldCondition(FIELD_CONDITION.GRAVITY)) {
    p.fail = true;
    return false;
  }
  ctx.message('tookTargetHigh', { pokemon: user, target });
  ctx.addTag(user, VOLATILE.CHARGING, { moveId: move.id, targetIndex: target.index }, { silent: true });
  ctx.addTag(user, VOLATILE.SEMI_INVULNERABLE, { kind: 'AIR', moveId: move.id }, { silent: true });
  ctx.removeTag(target, VOLATILE.CHARGING, { silent: true });
  ctx.addTag(target, VOLATILE.SEMI_INVULNERABLE, { kind: 'AIR', moveId: move.id }, { silent: true });
  ctx.addTag(target, VOLATILE.SKY_DROPPED, { sourceIndex: user.index }, { silent: true });
  p.charging = true;
  return true;
}, { selfTarget: true }),
needs(({ target }) => !target.types.some(t => normalizeKey(t) === 'FLYING'))];

const PLEDGE = { 518: 'WATER', 519: 'FIRE', 520: 'GRASS' };
const PLEDGE_PAIR = {
  'FIRE+WATER': { type: 'WATER', condition: SIDE_CONDITION.RAINBOW, own: true },
  'FIRE+GRASS': { type: 'FIRE', condition: SIDE_CONDITION.SEA_OF_FIRE },
  'GRASS+WATER': { type: 'GRASS', condition: SIDE_CONDITION.SWAMP },
};
/**
 * The Pledges: with an ally about to use another one, the first waits and the second hits alone with
 * power 150 (80 × 2 in Gen 5's tables), leaving a rainbow, a sea of fire or a swamp for 4 turns.
 */
export const pledge = () => [
  new EffectAttr('use', p => {
    const { ctx, user, move, state } = p;
    if (state.pledge) return false;
    const waiting = ctx.memory.pledge;
    if (waiting?.turn === ctx.turnNumber && waiting.side === user.side && waiting.type !== PLEDGE[move.id]) {
      ctx.memory.pledge = null;
      state.pledge = PLEDGE_PAIR[[waiting.type, PLEDGE[move.id]].sort().join('+')];
      ctx.message('movesCombined');
      return true;
    }
    const ally = ctx.allies(user).find(b => {
      const next = ctx.queuedMove(b);
      return next && PLEDGE[next.id] && next.id !== move.id;
    });
    if (!ally) return false;
    ctx.memory.pledge = { turn: ctx.turnNumber, side: user.side, type: PLEDGE[move.id] };
    ctx.message('waitingForMove', { pokemon: user, target: ally });
    ctx.moveNext(ally);
    p.handled = true;
    return true;
  }, { throughSubstitute: true }),
  power(p => {
    if (!p.state.pledge) return p.power;
    p.moveType = p.state.pledge.type;
    return 150;
  }),
  afterHit(({ ctx, user, state }) => {
    if (!state.pledge) return false;
    const foe = user.side === 'player' ? 'enemy' : 'player';
    return ctx.addSideCondition(state.pledge.own ? user.side : foe, state.pledge.condition, { turns: 4 }, { source: user });
  }),
];
