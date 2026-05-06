import BaseItem from './BaseItem.js';

export default class BlueCard extends BaseItem {
  constructor() {
    super({
      name: 'Blue Card',
      category: 'key',
      description: 'A card for accumulating points from the Buena\'s Password show.',
    });
  }
}
