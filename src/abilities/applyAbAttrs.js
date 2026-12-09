import { getAbility } from './abilityDefs.js';

/**
 * Run the attrs of the holder's ability for one hook. Attrs the rules' `abilityGen` leaves out
 * (`AbAttr.appliesIn`) are skipped. An attr whose `canApply` passes shows the
 * ability (`ctx.showAbility`, when the ctx has it and the attr's `showAbility` is on) and then
 * applies. Ability suppression and PokeRogue passives are the engine's business: it passes
 * `ability` explicitly to run a passive.
 *
 * @param {import('./AbAttr.js').AbilityHook} hook
 * @param {import('./AbAttr.js').AbAttrParams} params - needs `ctx` and `holder`
 * @param {string|null} [ability=params.holder.ability] - Ability key to run
 * @returns {boolean} true if any attr applied
 */
export default function applyAbAttrs(hook, params, ability = params.holder?.ability) {
  const rules = params.ctx.rules ?? params.ctx.generation;
  const def = getAbility(ability, rules);
  if (!def) return false;
  params.hook = hook;
  params.ability = def;
  let applied = false;
  for (const attr of def.attrs) {
    if (!attr.runsOn(hook) || !attr.appliesIn(rules)) continue;
    if (!attr.canApply(params)) continue;
    if (attr.showAbility) params.ctx.showAbility?.(params.holder, def.id);
    if (attr.apply(params)) applied = true;
  }
  return applied;
}

/**
 * Whether a battler's ability, or its PokeRogue passive, is `key` (an active, not-fainted check is the caller's).
 * @param {{ability?: string|null, passive?: string|null}|null|undefined} view
 * @param {string} key - Upper-snake ability key
 */
export function hasAbility(view, key) {
  return !!view && (view.ability === key || (!!view.passive && view.passive === key));
}

/**
 * Whether any active battler on the field has the ability (Damp, Cloud Nine).
 * @param {import('../mechanics/context.js').BattleContextPort} ctx
 * @param {import('../mechanics/context.js').BattlerView} from - Any battler on the field
 * @param {string} key
 */
export function fieldHasAbility(ctx, from, key) {
  return [from, ...ctx.allies(from), ...ctx.opponents(from)].some(b => !b.fainted && hasAbility(b, key));
}
