import { FormulaAbAttr } from './attrs/markerAttrs.js';

// ─── Shared places for formula abilities ────────────────────────────────────
// A FormulaAbAttr names where an ability with no hook of its own is handled.

export const DAMAGE = 'pokemon/utilities/calcDamage.js';
export const ABILITY_DAMAGE = 'mechanics/abilityDamage.js';
export const CRIT = 'mechanics/crit.js';
export const ACCURACY = 'mechanics/accuracy.js';
export const TURN_ORDER = 'mechanics/turnOrder.js';
export const TRAPPING = 'moves/attrs/switchMoveAttrs.js escapeBlocker + engine switch checks';
export const MOLD_BREAKING = `${ABILITY_DAMAGE} targetAbilities + engine ability hooks (the target's ability is ignored)`;
export const WEIGHT = 'moves/attrs/powerAttrs.js (Low Kick / Grass Knot weight)';

/** An attr list factory with one FormulaAbAttr. */
export const formula = (where, opts) => () => [new FormulaAbAttr(where, opts)];
