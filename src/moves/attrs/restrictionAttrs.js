import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { genNumber } from '../../mechanics/util.js';

// ─── Move restrictions ──────────────────────────────────────────────────────
// Disable, Encore, Taunt, Torment, Imprison, Spite and Grudge. The attrs set the tags; the engine
// enforces them (command menu, move cancellers, end-of-turn countdowns). Tag states:
//   DISABLED {moveId, turns}   ENCORE {moveId, moveIndex, turns}   TAUNT {turns}
//   TORMENT {}                 IMPRISON {} (on the user)            GRUDGE {} (on the user)
// "Last move" is `target.lastMoveId`: the move the battler last used, null after a lost turn
// or a switch (pokeemerald gLastMoves, MOVE_UNAVAILABLE).

const STRUGGLE = 165;
const MIRROR_MOVE = 119;
const ENCORE = 227;

/** Slot index of the target's last move, or -1 when it has none or no longer knows it. */
function lastMoveSlot(target) {
  if (target.lastMoveId == null) return -1;
  return target.moveSlots.findIndex(m => m.id === target.lastMoveId);
}

/**
 * Disable: one of the target's moves can't be used for a few turns ("X's MOVE was disabled!").
 * - Gen 1: a random move with PP, 1–8 turns (label `disableSlot`, `disableTurns`).
 * - Gen 2: the target's last move, 2–8 turns. Gen 3: the last move, 2–5 turns.
 * Fails when a move is already disabled, or (Gen 2+) the last move is unknown or out of PP.
 */
export class DisableAttr extends MoveAttr {
  static key = 'DisableAttr';

  pick(p) {
    const { target, ctx } = p;
    const slots = target.moveSlots;
    if (genNumber(ctx.generation) === 1) {
      const withPp = slots.map((m, i) => i).filter(i => slots[i].pp > 0);
      if (!withPp.length) return -1;
      return withPp.length === 1 ? withPp[0] : withPp[ctx.rng.int(withPp.length, 'disableSlot')];
    }
    const i = lastMoveSlot(target);
    return i >= 0 && slots[i].pp > 0 ? i : -1;
  }

  canApply(p) {
    return !!p.target && !p.target.hasTag(VOLATILE.DISABLED);
  }

  apply(p) {
    const { ctx, user, target } = p;
    const i = this.pick(p);
    if (i < 0) return false;
    const gen = genNumber(ctx.generation);
    const turns = gen === 1 ? ctx.rng.int(8, 'disableTurns') + 1
      : gen === 2 ? ctx.rng.int(7, 'disableTurns') + 2
        : ctx.rng.int(4, 'disableTurns') + 2;
    const moveId = target.moveSlots[i].id;
    ctx.addTag(target, VOLATILE.DISABLED, { moveId, turns }, { source: user, silent: true });
    ctx.message('moveDisabled', { pokemon: target, move: moveId });
    return true;
  }
}

/**
 * Encore: the target must repeat its last move for 3–6 turns (Gen 2–3; label `encoreTurns`).
 * Fails when it is already encored, its last move is Struggle, Encore or Mirror Move, or that
 * move is unknown or out of PP.
 */
export class EncoreAttr extends MoveAttr {
  static key = 'EncoreAttr';

  canApply(p) {
    const t = p.target;
    if (!t || t.hasTag(VOLATILE.ENCORE)) return false;
    if ([STRUGGLE, ENCORE, MIRROR_MOVE].includes(t.lastMoveId)) return false;
    const i = lastMoveSlot(t);
    return i >= 0 && t.moveSlots[i].pp > 0;
  }

  apply(p) {
    const { ctx, user, target } = p;
    const moveIndex = lastMoveSlot(target);
    const turns = ctx.rng.int(4, 'encoreTurns') + 3;
    ctx.addTag(target, VOLATILE.ENCORE, { moveId: target.lastMoveId, moveIndex, turns }, { source: user, silent: true });
    ctx.message('gotEncore', { pokemon: target });
    return true;
  }
}

/** Taunt: the target can't use moves with no base power for 2 turns (this one and the next). */
export class TauntAttr extends MoveAttr {
  static key = 'TauntAttr';

  canApply(p) { return !!p.target && !p.target.hasTag(VOLATILE.TAUNT); }

  apply(p) {
    p.ctx.addTag(p.target, VOLATILE.TAUNT, { turns: 2 }, { source: p.user, silent: true });
    p.ctx.message('fellForTaunt', { pokemon: p.target });
    return true;
  }
}

/** Torment: the target can't use the same move twice in a row until it switches out. */
export class TormentAttr extends MoveAttr {
  static key = 'TormentAttr';

  canApply(p) { return !!p.target && !p.target.hasTag(VOLATILE.TORMENT); }

  apply(p) {
    p.ctx.addTag(p.target, VOLATILE.TORMENT, {}, { source: p.user, silent: true });
    p.ctx.message('subjectedToTorment', { pokemon: p.target });
    return true;
  }
}

/**
 * Imprison: foes can't use any move the user also knows, until the user leaves the field.
 * Gen 3 fails when no foe shares a move with the user.
 */
export class ImprisonAttr extends MoveAttr {
  static key = 'ImprisonAttr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  canApply(p) {
    const { ctx, user } = p;
    if (user.hasTag(VOLATILE.IMPRISON)) return false;
    const mine = new Set(user.moveIds);
    return ctx.opponents(user).some(o => o.moveIds.some(id => mine.has(id)));
  }

  apply(p) {
    p.ctx.addTag(p.user, VOLATILE.IMPRISON, {}, { source: p.user, silent: true });
    p.ctx.message('sealedMoves', { pokemon: p.user });
    return true;
  }
}

/**
 * Spite: the target's last move loses 2–5 PP (label `spitePp`; no more than it has).
 * Fails without a last move or when it has no PP left (Gen 3: when it has 1 PP or less).
 */
export class SpiteAttr extends MoveAttr {
  static key = 'SpiteAttr';

  canApply(p) {
    const t = p.target;
    if (!t) return false;
    const i = lastMoveSlot(t);
    const min = genNumber(p.ctx.generation) >= 3 ? 1 : 0;
    return i >= 0 && t.moveSlots[i].pp > min;
  }

  apply(p) {
    const { ctx, target } = p;
    const i = lastMoveSlot(target);
    const amount = Math.min(target.moveSlots[i].pp, ctx.rng.int(4, 'spitePp') + 2);
    const reduced = ctx.reducePp(target, i, amount);
    ctx.message('spite', { pokemon: target, move: target.moveSlots[i].id, count: reduced });
    return true;
  }
}

/**
 * Grudge: if a foe's move makes the user faint before it moves again, that move loses all its
 * PP (the engine applies it). Ends when the user next tries to move.
 */
export class GrudgeAttr extends MoveAttr {
  static key = 'GrudgeAttr';

  constructor(opts = {}) { super({ selfTarget: true, ...opts }); }

  canApply(p) { return !p.user.hasTag(VOLATILE.GRUDGE); }

  apply(p) {
    p.ctx.addTag(p.user, VOLATILE.GRUDGE, {}, { source: p.user, silent: true });
    p.ctx.message('wantsGrudge', { pokemon: p.user });
    return true;
  }
}
