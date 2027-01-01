import BaseItem from './BaseItem.js';

export default class BerryPouch extends BaseItem {
  constructor() {
    super({
      name: 'Berry Pouch',
      category: 'key',
      description: 'A convenient container that holds Berries.',
      onUse: (field) => {
        field.openCase('berry-pouch');
        return true;
      },
    });
  }
}
