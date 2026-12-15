// ─── Ability framework (AbAttr v2; see docs/BattleRules.md "Abilities") ─────

export { default as AbAttr } from './AbAttr.js';
export { default as applyAbAttrs, hasAbility, fieldHasAbility } from './applyAbAttrs.js';
export {
  getAbility, getAvailableAbility, abilityRunsOn, abilityDisplayName, abilityDescription,
  GEN3_ABILITY_KEYS, GEN4_ABILITY_KEYS, GEN5_ABILITY_KEYS, LATER_ABILITY_KEYS, ABILITY_KEYS,
} from './abilityDefs.js';
export { abilityBlocks } from './abilityBlocks.js';

// ─── Attr classes ───────────────────────────────────────────────────────────

export * from './attrs/markerAttrs.js';
export * from './attrs/switchInAttrs.js';
export * from './attrs/blockAttrs.js';
export * from './attrs/immunityAttrs.js';
export * from './attrs/contactAttrs.js';
export * from './attrs/endTurnAttrs.js';
export * from './attrs/statAttrs.js';
export * from './attrs/hitAttrs.js';
export * from './attrs/fieldAttrs.js';
