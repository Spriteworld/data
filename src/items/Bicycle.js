import BaseItem from './BaseItem.js';

/** FRLG's gText_CantDismountBike. */
const CANT_DISMOUNT = "You can't dismount your BIKE here.";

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
      // Get on outdoors where the map allows it (map-settings can_bike); getting off is always allowed,
      // but on Cycling Road.
      // Never while surfing: that would put the bike on the water.
      onUse: (field) => {
        if (field.onSurf || field.inside) return false;
        if (field.onBike) {
          if (field.onCyclingRoad) return CANT_DISMOUNT;
          field.setBike(false);
          return true;
        }
        if (!field.canBike) return false;
        field.setBike(true, kind);
        return true;
      },
    });
  }
}
