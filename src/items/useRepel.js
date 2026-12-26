/**
 * What a Repel does when used in the overworld (pokefirered FieldUseFunc_Repel): keeps weak wild Pokémon away for
 * `steps` steps. Not while one is still in effect.
 * @param {number} steps
 * @returns {(field: import('./BaseItem.js').FieldContext) => true|string}
 */
export const useRepel = (steps) => (field) => {
  if (field.repelSteps > 0) return 'But the effects of a REPEL\nlingered from earlier.';
  field.repel(steps);
  return true;
};
