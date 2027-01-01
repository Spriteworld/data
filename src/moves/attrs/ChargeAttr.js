import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { genNumber } from '../../mechanics/util.js';
import { isRainy, isSunny, weatherFor } from '../../weather.js';

/** Semi-invulnerable state per move id: which moves can still hit the user. */
export const SEMI_INVULNERABLE_KIND = Object.freeze({ 19: 'AIR', 340: 'AIR', 91: 'UNDERGROUND', 291: 'UNDERWATER', 467: 'VANISHED', 566: 'VANISHED' });

/**
 * Two-turn move. Turn 1 adds CHARGING (and SEMI_INVULNERABLE for Fly/Dig/Dive/Bounce), shows
 * the charge text and stops the move (`p.charging = true`). Turn 2 removes the tags and the
 * move goes ahead. Solar Beam skips the charge turn in sun (Gen 2+). Skull Bash raises
 * Defense on the charge turn (Gen 2+).
 */
export default class ChargeAttr extends MoveAttr {
  static key = 'ChargeAttr';
  static defaultTrigger = 'charge';

  /** @param {{boostDefense?: boolean, sunSkips?: boolean, rainSkips?: boolean, boost?: object}} [opts] */
  constructor(opts = {}) {
    super({ ...opts, selfTarget: true });
    this.boostDefense = opts.boostDefense ?? false;
    /** Stat stages gained on the charge turn (Meteor Beam). */
    this.boost = opts.boost ?? null;
    this.sunSkips = opts.sunSkips ?? false;
    /** Electro Shot: rain skips the charge, and the boost still comes. */
    this.rainSkips = opts.rainSkips ?? false;
  }

  apply(p) {
    const { ctx, user, move } = p;
    if (user.hasTag(VOLATILE.CHARGING)) {
      ctx.removeTag(user, VOLATILE.CHARGING, { silent: true });
      if (user.hasTag(VOLATILE.SEMI_INVULNERABLE)) ctx.removeTag(user, VOLATILE.SEMI_INVULNERABLE, { silent: true });
      return false;
    }
    const gen = genNumber(ctx.generation);
    const text = move.multiTurn?.chargeMessage ?? '{name} is charging up!';
    ctx.message('custom', { text: text.replace('{name}', '{pokemon}'), pokemon: user });
    // Sun or extremely harsh sunlight skips the charge, unless the user holds a Utility Umbrella.
    if (this.sunSkips && gen >= 2 && isSunny(weatherFor(ctx.weather, user.holdEffect))) return false;
    if (this.rainSkips && isRainy(weatherFor(ctx.weather, user.holdEffect))) {
      if (this.boost) ctx.changeStatStages(user, this.boost, { source: user, self: true });
      return false;
    }

    ctx.addTag(user, VOLATILE.CHARGING, { moveId: move.id }, { silent: true });
    const kind = SEMI_INVULNERABLE_KIND[move.id];
    if (kind) ctx.addTag(user, VOLATILE.SEMI_INVULNERABLE, { kind, moveId: move.id }, { silent: true });
    if (this.boostDefense && gen >= 2) ctx.changeStatStages(user, { defense: 1 }, { source: user, self: true });
    if (this.boost) ctx.changeStatStages(user, this.boost, { source: user, self: true });
    p.charging = true;
    return true;
  }
}
