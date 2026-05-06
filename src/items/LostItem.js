import BaseItem from './BaseItem.js';

export default class LostItem extends BaseItem {
  constructor() {
    super({
      name: 'Lost Item',
      category: 'key',
      description: 'A Poké Doll lost by the Copycat girl in Saffron City.',
    });
  }
}
