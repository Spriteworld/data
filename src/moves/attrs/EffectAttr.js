import MoveAttr from './MoveAttr.js';

/**
 * A move effect written as a function: for effects one move has and no other shares.
 * `fn(p)` returns true when it did something (false on a status move's `hit` = "But it failed!").
 */
export default class EffectAttr extends MoveAttr {
  static key = 'EffectAttr';

  /**
   * @param {string|string[]} trigger
   * @param {(p: import('./MoveAttr.js').MoveAttrParams) => boolean|void} fn
   * @param {{ selfTarget?: boolean, secondary?: boolean, chance?: number, throughSubstitute?: boolean }} [opts]
   */
  constructor(trigger, fn, opts = {}) {
    super({ ...opts, trigger });
    this.fn = fn;
    this.throughSubstitute = opts.throughSubstitute ?? false;
  }

  get blockedBySubstitute() {
    return !this.selfTarget && !this.throughSubstitute;
  }

  apply(p) {
    return this.fn(p) !== false;
  }
}

/** On `hit`, against the target. */
export const onHit = (fn, opts) => new EffectAttr('hit', fn, opts);
/** On `hit`, for the user (or its side, or the field). */
export const onSelf = (fn, opts) => new EffectAttr('hit', fn, { selfTarget: true, ...opts });
/** Once after every target, when the move hit something. */
export const afterHit = fn => new EffectAttr('afterMove', p => (p.anyHit && !p.user.fainted ? fn(p) : false), { selfTarget: true });
/** Sets the move's power (`fn` returns it) or changes the damage calculation. */
export const power = fn => new EffectAttr('power', p => {
  const n = fn(p);
  if (typeof n === 'number') p.power = Math.max(1, Math.floor(n));
  return true;
});
/** Fails the move unless `fn` is true. */
export const needs = (fn, failMessage) => new EffectAttr('accuracy', p => {
  if (fn(p)) return true;
  p.fail = true;
  if (failMessage) p.failMessage = failMessage;
  return false;
}, { throughSubstitute: true });
/** Merges options into the damage calculation (mechanics: calcDamage `mods`). */
export const calcMods = mods => power(p => { p.calc = { ...p.calc, ...(typeof mods === 'function' ? mods(p) : mods) }; });
