import { getHeldItem } from './heldItems.js';

/**
 * Run the attrs of the holder's item for one hook. Items do nothing for a fainted holder except
 * where the attr says otherwise (none in Gen 2–3).
 *
 * @param {import('./HeldItemAttr.js').HeldItemHook} hook
 * @param {import('./HeldItemAttr.js').HeldItemAttrParams} params - needs `ctx` and `holder`
 * @param {string|null} [item=params.holder.item] - Item id to run
 * @returns {boolean} true if any attr applied
 */
export default function applyHeldItem(hook, params, item = params.holder?.item) {
  const def = getHeldItem(item, params.ctx.generation);
  if (!def || params.holder.fainted) return false;
  params.hook = hook;
  params.item = def;
  let applied = false;
  for (const attr of def.attrs) {
    if (!attr.runsOn(hook) || !attr.canApply(params)) continue;
    if (attr.apply(params)) applied = true;
  }
  return applied;
}
