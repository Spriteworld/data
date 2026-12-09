import MoveAttr from './MoveAttr.js';
import { SIDE_CONDITION } from '../../sideConditions.js';

// ─── Delayed moves: Future Sight, Doom Desire, Wish ─────────────────────────
// Both set a per-slot effect (`ctx.addSlotEffect`) that the engine resolves at the end of a
// later turn; the effect stays with the field position, so it lands on whoever is there.

const DOOM_DESIRE = 353;

/**
 * Future Sight / Doom Desire (pokeemerald Cmd_trysetfutureattack; pokecrystal
 * BattleCommand_FutureSight). Runs on the `use` trigger, before Protect, Substitute and the
 * accuracy check: the move never misses when used. Stores typeless damage (no crit, STAB,
 * type or random; `p.typelessDamage()`) against the target's slot for 3 end-of-turns; fails
 * while one is pending. The engine rolls accuracy and the random factor when it lands.
 * Gen 2 keeps one per user side, which is the same slot in singles.
 */
export class FutureAttackAttr extends MoveAttr {
  static key = 'FutureAttackAttr';
  static defaultTrigger = 'use';

  apply(p) {
    const { ctx, user, target, move } = p;
    p.handled = true;
    const state = { turns: 3, moveId: move.id, damage: p.typelessDamage?.() ?? 0 };
    if (!ctx.addSlotEffect(target.index, SIDE_CONDITION.FUTURE_SIGHT, state, { source: user })) {
      p.fail = true;
      return true;
    }
    if (move.id === DOOM_DESIRE) ctx.message('choseDoomDesire', { pokemon: user, move: move.id });
    else ctx.message('foresawAttack', { pokemon: user });
    return true;
  }
}

/**
 * Wish (pokeemerald Cmd_trywish): at the end of the next turn, whoever is in the user's slot
 * heals half its max HP. Fails while a Wish is pending there. No message when used.
 */
export class WishAttr extends MoveAttr {
  static key = 'WishAttr';

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  apply({ ctx, user }) {
    return ctx.addSlotEffect(user.index, SIDE_CONDITION.WISH, { turns: 2 }, { source: user });
  }
}
