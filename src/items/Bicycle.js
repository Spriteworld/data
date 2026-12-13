import BaseItem from './BaseItem.js';

export default class Bicycle extends BaseItem {
  constructor() {
    super({
      name: 'Bicycle',
      category: 'key',
      description: 'A folding bike that enables faster travel.',
      // Get on outdoors where the map allows it (map-settings can_bike); getting off is always allowed.
      onUse: (field) => {
        if (field.inside) return false;
        if (field.onBike) {
          field.setBike(false);
          return true;
        }
        if (!field.canBike) return false;
        field.setBike(true);
        return true;
      },
    });
  }
}
