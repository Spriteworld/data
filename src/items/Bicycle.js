import BaseItem from './BaseItem.js';

/** FRLG's gText_CantDismountBike. */
const CANT_DISMOUNT = "You can't dismount your BIKE here.";
/** Heavy snow: the bike can't be got on, and the game puts a rider off it. */
export const SNOWED_IN = 'The weather is too heavy to use the bike safely';

export default class Bicycle extends BaseItem {
  /**
   * @param {object} [bike] - Emerald's two are bikes of other kinds (MachBike.js, AcroBike.js)
   * @param {'bicycle'|'mach'|'acro'} [bike.kind]
   */
  constructor({ name = 'Bicycle', description = 'A folding bike that enables faster travel.', kind = 'bicycle' } = {}) {
    super({
      name,
      category: 'key',
      description,
      // Get on where the map allows it (`canBike`: not in buildings or caves); getting off is always allowed,
      // but on Cycling Road.
      // Never while surfing: that would put the bike on the water.
      onUse: (field) => {
        if (field.onSurf) return false;
        if (field.onBike) {
          if (field.onCyclingRoad) return CANT_DISMOUNT;
          field.setBike(false);
          return true;
        }
        if (!field.canBike) return false;
        if (field.snowedIn) return SNOWED_IN;
        field.setBike(true, kind);
        return true;
      },
    });
  }
}
