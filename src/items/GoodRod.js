import BaseItem from './BaseItem.js';

export default class GoodRod extends BaseItem {
  constructor() {
    super({
      name: 'Good Rod',
      category: 'key',
      description: 'A new, good-quality fishing rod. Use by any body of water.',
    });
  }
}
