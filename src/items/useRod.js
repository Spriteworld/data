/**
 * A fishing rod's `onUse`: casts it into the water ahead, on foot, on the bike or surfing.
 * @param {'old'|'good'|'super'} rod
 * @returns {(field: import('./BaseItem.js').FieldContext) => boolean}
 */
export const fishWith = (rod) => (field) => {
  if (!field.canFishAhead) return false;
  field.fish(rod);
  return true;
};
