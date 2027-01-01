/**
 * Run every attr of a move for one trigger.
 * Secondary attrs roll the effect chance once per call (one roll per target per hit).
 * When `params.behindSubstitute` is set (the hit struck a Substitute), `hit` attrs with
 * `blockedBySubstitute` are skipped.
 *
 * @param {import('./MoveAttr.js').MoveAttrTrigger} trigger
 * @param {import('./MoveAttr.js').MoveAttrParams} params
 * @param {import('./MoveAttr.js').default[]} [attrs=params.move.attrs]
 * @returns {boolean} true if any attr applied
 */
export default function applyMoveAttrs(trigger, params, attrs = params.move?.attrs ?? []) {
  let applied = false;
  let rolled = null;
  params.trigger = trigger;
  for (const attr of attrs) {
    if (!attr.runsOn(trigger)) continue;
    if (trigger === 'hit' && params.behindSubstitute && attr.blockedBySubstitute) continue;
    if (!attr.canApply(params)) continue;
    if (attr.secondary && attr.chance != null) {
      // An effect with a chance of its own (the Fang moves roll the status and the flinch apart).
      if (!attr.rollChance(params)) continue;
    } else if (attr.secondary) {
      if (rolled === null) rolled = attr.rollChance(params);
      if (!rolled) continue;
    }
    if (attr.apply(params)) applied = true;
  }
  return applied;
}
