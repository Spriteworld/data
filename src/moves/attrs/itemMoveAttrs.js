import MoveAttr from './MoveAttr.js';
import { genNumber, abilityIs } from '../../mechanics/util.js';

// ─── Moves that move held items ─────────────────────────────────────────────
// Thief / Covet and Knock Off act after their damage (`hit`); Trick and Recycle are status
// moves (`hit`, false = "But it failed!"). Items are the battler's `item` ids. Taking or
// swapping an item is permanent (pokeemerald REQUEST_HELDITEM_BATTLE writes the party data);
// a knocked-off item is gone only for the rest of the battle.

const STICKY_HOLD = 'STICKY_HOLD';

const itemKey = item => String(item ?? '').toUpperCase().replace(/[\s-]+/g, '_');

/** Mail can't be stolen or swapped (pokeemerald IS_ITEM_MAIL, pokecrystal ItemIsMail). */
export const isMail = item => itemKey(item).endsWith('_MAIL');

/** Items no move can take: Mail and (Gen 3) the Enigma Berry. */
export const isUntakeableItem = item => isMail(item) || itemKey(item) === 'ENIGMA_BERRY';

/** "X's STICKY HOLD made <move> ineffective!" (pokeemerald BattleScript_NoItemSteal / StickyHoldActivates). */
function stickyHold(p) {
  p.ctx.message('madeMoveIneffective', { pokemon: p.target, ability: STICKY_HOLD, move: p.move.id });
}

/**
 * Thief / Covet: after the hit, an item-less user takes the target's item (pokeemerald
 * MOVE_EFFECT_STEAL_ITEM, pokecrystal BattleCommand_Thief). Works even if the hit made the
 * target faint, but not through a Substitute.
 * - Gen 3: the enemy side never steals (regular battles); a user whose item was knocked off
 *   can't; Sticky Hold stops it with a message; Mail and the Enigma Berry can't be taken.
 * - Gen 2: either side steals; Mail can't be taken.
 * "X stole Y's ITEM!" (Gen 2: "X stole ITEM from its foe!")
 */
export class StealItemAttr extends MoveAttr {
  static key = 'StealItemAttr';
  static defaultTrigger = 'hit';

  apply(p) {
    const { ctx, user, target } = p;
    const gen = genNumber(ctx.generation);
    if (user.fainted) return false;
    if (gen >= 3 && (user.side === 'enemy' || user.knockedOff)) return false;
    if (target.item && abilityIs(target, STICKY_HOLD)) {
      stickyHold(p);
      return false;
    }
    const item = target.item;
    if (user.item || !item || (gen >= 3 ? isUntakeableItem(item) : isMail(item))) return false;
    ctx.setItem(target, null, { permanent: true });
    ctx.setItem(user, item, { permanent: true });
    if (gen === 2) ctx.message('stoleItemGen2', { pokemon: user, item });
    else ctx.message('stoleItem', { pokemon: user, target, item });
    return true;
  }
}

/**
 * Knock Off: after the hit, the target loses its item for the rest of the battle, if it is
 * still standing and not behind a Substitute; Sticky Hold stops it (pokeemerald
 * MOVE_EFFECT_KNOCK_OFF). "X knocked off Y's ITEM!"
 */
export class KnockOffAttr extends MoveAttr {
  static key = 'KnockOffAttr';
  static defaultTrigger = 'hit';

  apply(p) {
    const { ctx, user, target } = p;
    if (target.fainted || !target.item) return false;
    if (abilityIs(target, STICKY_HOLD)) {
      stickyHold(p);
      return false;
    }
    const item = target.item;
    ctx.setItem(target, null, { knockedOff: true });
    ctx.message('knockedOffItem', { pokemon: user, target, item });
    return true;
  }
}

/**
 * Trick: user and target swap items, for good (pokeemerald Cmd_tryswapitems). Fails when the
 * user is on the enemy side (regular battles), either item was knocked off, neither holds an
 * item, or either holds Mail or the Enigma Berry. Sticky Hold stops it with its own message
 * (`p.silentFail`: no "But it failed!").
 * "X switched items with its opponent!", then who obtained what.
 */
export class TrickAttr extends MoveAttr {
  static key = 'TrickAttr';
  static defaultTrigger = 'hit';

  get blockedBySubstitute() { return false; }

  apply(p) {
    const { ctx, user, target } = p;
    if (user.side === 'enemy' || user.knockedOff || target.knockedOff) return false;
    const mine = user.item ?? null;
    const theirs = target.item ?? null;
    if ((!mine && !theirs) || isUntakeableItem(mine) || isUntakeableItem(theirs)) return false;
    if (abilityIs(target, STICKY_HOLD)) {
      stickyHold(p);
      p.silentFail = true;
      return false;
    }
    ctx.setItem(user, theirs, { permanent: true });
    ctx.setItem(target, mine, { permanent: true });
    ctx.message('switchedItems', { pokemon: user });
    if (theirs) ctx.message('obtainedItem', { pokemon: user, item: theirs });
    if (mine) ctx.message('obtainedItem', { pokemon: target, item: mine });
    return true;
  }
}

/**
 * Recycle: an item-less user gets back the last item it used up this battle (pokeemerald
 * Cmd_tryrecycleitem). "X found one ITEM!"
 */
export class RecycleAttr extends MoveAttr {
  static key = 'RecycleAttr';
  static defaultTrigger = 'hit';

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  apply(p) {
    const { ctx, user } = p;
    const item = user.usedItem ?? null;
    if (!item || user.item) return false;
    ctx.setItem(user, item, { permanent: true, recycled: true });
    ctx.message('foundOneItem', { pokemon: user, item });
    return true;
  }
}
