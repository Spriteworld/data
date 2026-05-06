import BaseItem from './BaseItem.js';

export default class DireHit extends BaseItem {
  constructor() {
    super({
      name: 'Dire Hit',
      category: 'battle',
      price: 650,
      description: 'Raises critical-hit ratio in battle.',
    });
  }
}
