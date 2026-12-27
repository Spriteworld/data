import BaseItem from './BaseItem.js';

export default class Itemfinder extends BaseItem {
  constructor() {
    super({
      name: 'Itemfinder',
      category: 'key',
      description: 'A device that signals when there is a hidden item nearby.',
      onUse: (field) => {
        field.findItems();
        return true;
      },
    });
  }
}
