// ─── Battle held items (HeldItemAttr v2; see heldItems.js) ──────────────────
export { getHeldItem, normalizeItemId, holdEffectOf, heldItemName, heldItemRunsOn, kingsRockAffects, restoredHp } from './heldItems.js';
export { default as HeldItemAttr } from './HeldItemAttr.js';
export { default as applyHeldItem } from './applyHeldItem.js';
import * as HeldItemAttrs from './attrs/index.js';

export { HeldItemAttrs };
export { HELD_ITEMS_GEN2, KINGS_ROCK_MOVES_GEN2 } from './gen_2.js';
export { HELD_ITEMS_GEN3 } from './gen_3.js';
export { HELD_ITEMS_LATER } from './later.js';
