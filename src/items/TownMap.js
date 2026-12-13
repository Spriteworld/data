import BaseItem from './BaseItem.js';

export default class TownMap extends BaseItem {
  constructor() {
    super({
      name: 'Town Map',
      category: 'key',
      description: 'A very convenient map that can be viewed anytime.',
      onUse: (field) => {
        field.openTownMap();
        return true;
      },
    });
  }
}
