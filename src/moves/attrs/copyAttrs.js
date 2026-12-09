import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { genNumber } from '../../mechanics/util.js';
// moveDefs imports this file (through effectAttrs); getMoveDef is only called at apply time.
import { getMoveDef } from '../moveDefs.js';

// ─── Moves that copy from the target ────────────────────────────────────────
// Mimic, Sketch and Transform copy moves; Role Play and Skill Swap copy abilities. They run on
// the `hit` trigger (returning false = "But it failed!"). Changes last until the battler leaves
// the field, except Sketch, which rewrites the party Pokémon's move for good.

const ID = { METRONOME: 118, MIMIC: 102, STRUGGLE: 165, SKETCH: 166, SLEEP_TALK: 214 };

/** Moves Gen 3 Mimic can't copy (pokeemerald sMovesForbiddenToCopy, Mimic part). */
const MIMIC_FORBIDDEN = new Set([ID.METRONOME, ID.STRUGGLE, ID.SKETCH, ID.MIMIC]);

const WONDER_GUARD = 'WONDER_GUARD';

const gen3 = gen => Math.min(genNumber(gen), 3);

/** Base: a `hit` effect; the Substitute check happens before the move runs (moves/substitute.js). */
class CopyAttr extends MoveAttr {
  static defaultTrigger = 'hit';

  get blockedBySubstitute() { return false; }
}

/**
 * The slot the copied move goes into: the slot the move was chosen from (pokeemerald gCurrMovePos;
 * Metronome → Mimic in Gen 1 replaces Metronome), or the copying move's own slot when it was
 * called by Sleep Talk.
 */
function copySlot(p) {
  const ids = p.user.moveIds;
  if (p.moveIndex != null && p.moveIndex >= 0 && ids[p.moveIndex] === p.move.id) return p.moveIndex;
  const own = ids.indexOf(p.move.id);
  if (own >= 0) return own;
  return p.moveIndex != null && p.moveIndex >= 0 ? p.moveIndex : -1;
}

/**
 * Mimic: the user swaps Mimic for a move of the target's until it leaves the field.
 * - Gen 3 (pokeemerald Cmd_mimicattackcopy): the target's last move, PP min(PP, 5). Fails when it
 *   has none, it is Metronome / Struggle / Sketch / Mimic, the user is transformed or knows it.
 * - Gen 2 (pokecrystal BattleCommand_Mimic): the target's last move with 5 PP; fails on none,
 *   Struggle, or a move the user knows.
 * - Gen 1: a random move from the target's moveset (the player picks it on cartridge); the slot
 *   keeps Mimic's PP.
 * "X learned Y!"
 */
export class MimicAttr extends CopyAttr {
  static key = 'MimicAttr';

  apply(p) {
    const { ctx, user, target } = p;
    const gen = gen3(ctx.generation);
    const slot = copySlot(p);
    if (slot < 0) return false;
    let id;
    let pp;
    let maxPp;
    if (gen === 1) {
      const ids = target.moveIds.filter(Boolean);
      if (ids.length === 0) return false;
      id = ids.length === 1 ? ids[0] : ids[ctx.rng.int(ids.length, 'mimic')];
      pp = user.moveSlots[slot]?.pp ?? 0;
      maxPp = user.moveSlots[slot]?.maxPp ?? pp;
    } else {
      id = target.lastMoveId ?? null;
      if (!id || id === ID.STRUGGLE || user.moveIds.includes(id)) return false;
      if (gen === 3 && (MIMIC_FORBIDDEN.has(id) || user.hasTag(VOLATILE.TRANSFORMED))) return false;
      pp = gen === 2 ? 5 : Math.min(getMoveDef(id, ctx.rules ?? ctx.generation).pp, 5);
    }
    ctx.setMoveSlot(user, slot, id, maxPp === undefined ? { pp } : { pp, maxPp });
    ctx.message('learnedMove', { pokemon: user, move: id });
    return true;
  }
}

/**
 * Sketch: the user's Sketch becomes the target's last move for good, with the move's full PP
 * (pokeemerald Cmd_copymovepermanently, pokecrystal BattleCommand_Sketch). Fails on no move,
 * Struggle, Sketch, or a move the user knows (Sketch slots aside). Gen 3 fails when the user is
 * transformed; Gen 2 when the target is. A Substitute stops it (moves/substitute.js).
 * "X SKETCHED Y!"
 */
export class SketchAttr extends CopyAttr {
  static key = 'SketchAttr';

  apply(p) {
    const { ctx, user, target } = p;
    const gen = gen3(ctx.generation);
    if ((gen === 3 ? user : target).hasTag(VOLATILE.TRANSFORMED)) return false;
    const id = target.lastMoveId ?? null;
    if (!id || id === ID.STRUGGLE || id === ID.SKETCH) return false;
    if (user.moveIds.some(known => known === id && known !== ID.SKETCH)) return false;
    const slot = copySlot(p);
    if (slot < 0) return false;
    ctx.setMoveSlot(user, slot, id, { pp: getMoveDef(id, ctx.rules ?? ctx.generation).pp, permanent: true });
    ctx.message('sketchedMove', { pokemon: user, move: id });
    return true;
  }
}

/**
 * Transform: the user becomes a copy of the target until it leaves the field: species, stats
 * (not HP), moves, stat stages, types, IVs and (Gen 3) ability; each copied move has
 * min(PP, 5) PP (5 in Gen 1/2). Fails when the target is already transformed (Gen 2+)
 * (pokeemerald Cmd_transformdataexecution, pokecrystal BattleCommand_Transform).
 * "X transformed into Y!"
 */
export class TransformAttr extends CopyAttr {
  static key = 'TransformAttr';

  apply(p) {
    const { ctx, user, target } = p;
    const gen = gen3(ctx.generation);
    if (gen >= 2 && target.hasTag(VOLATILE.TRANSFORMED)) return false;
    const moves = target.moveIds.filter(Boolean).map(id => ({
      id, pp: gen === 3 ? Math.min(getMoveDef(id, ctx.rules ?? ctx.generation).pp, 5) : 5,
    }));
    const species = target.species;
    ctx.transform(user, target, { moves });
    ctx.message('transformedInto', { pokemon: user, species: String(species).toUpperCase() });
    return true;
  }
}

/** Role Play: the user copies the target's ability; fails on none or Wonder Guard (pokeemerald Cmd_trycopyability). */
export class RolePlayAttr extends CopyAttr {
  static key = 'RolePlayAttr';

  apply(p) {
    const { ctx, user, target } = p;
    if (!target.ability || target.ability === WONDER_GUARD) return false;
    ctx.setAbility(user, target.ability);
    ctx.message('copiedAbility', { pokemon: user, target, ability: target.ability });
    return true;
  }
}

/**
 * Skill Swap: user and target swap abilities; fails when neither has one or either has
 * Wonder Guard (pokeemerald Cmd_tryswapabilities).
 */
export class SkillSwapAttr extends CopyAttr {
  static key = 'SkillSwapAttr';

  apply(p) {
    const { ctx, user, target } = p;
    const mine = user.ability ?? null;
    const theirs = target.ability ?? null;
    if ((!mine && !theirs) || mine === WONDER_GUARD || theirs === WONDER_GUARD) return false;
    ctx.setAbility(user, theirs);
    ctx.setAbility(target, mine);
    ctx.message('swappedAbilities', { pokemon: user });
    return true;
  }
}
