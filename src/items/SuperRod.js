import BaseItem from './BaseItem.js';

export default class SuperRod extends BaseItem {
  constructor() {
    super({
      name: 'Super Rod',
      category: 'key',
      description: 'An awesome, high-tech fishing rod. Use by any body of water.',
    });
  }
}
