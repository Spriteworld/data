import BaseItem from './BaseItem.js';

export default class CardKey extends BaseItem {
  constructor() {
    super({
      name: 'Card Key',
      category: 'key',
      description: 'A card key that opens doors in the Silph Co. building.',
    });
  }
}
