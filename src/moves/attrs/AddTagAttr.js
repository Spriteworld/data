import MoveAttr from './MoveAttr.js';
import { normalizeKey } from '../../mechanics/util.js';

/**
 * Adds a volatile tag (Focus Energy, Leech Seed, Mean Look, Minimize, Defense Curl …).
 * Fails when the subject already has it, or has one of `failIfTypes` (Leech Seed vs Grass).
 * `state` may be a function of the params (to record the source battler).
 * `quiet` tags (Minimize, Defense Curl) never fail and add no message.
 */
export default class AddTagAttr extends MoveAttr {
  static key = 'AddTagAttr';

  /**
   * @param {string} tag
   * @param {{selfTarget?: boolean, secondary?: boolean, failIfTypes?: string[], state?: object|function, quiet?: boolean}} [opts]
   */
  constructor(tag, opts = {}) {
    super(opts);
    this.tag = tag;
    this.failIfTypes = (opts.failIfTypes ?? []).map(normalizeKey);
    this.state = opts.state ?? {};
    this.quiet = opts.quiet ?? false;
  }

  canApply(p) {
    const mon = this.subject(p);
    return !!mon && !mon.fainted;
  }

  apply(p) {
    const mon = this.subject(p);
    if (this.quiet) {
      if (!mon.hasTag(this.tag)) p.ctx.addTag(mon, this.tag, {}, { silent: true });
      return true;
    }
    if (mon.types.some(t => this.failIfTypes.includes(normalizeKey(t)))) return false;
    const state = typeof this.state === 'function' ? this.state(p) : { ...this.state };
    return p.ctx.addTag(mon, this.tag, state, { source: p.user, moveId: p.move.id });
  }
}
