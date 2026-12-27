import BaseItem from './BaseItem.js';
import { fishWith } from './useRod.js';

export default class SuperRod extends BaseItem {
  constructor() {
    super({
      name: 'Super Rod',
      category: 'key',
      description: 'An awesome, high-tech fishing rod. Use by any body of water.',
      onUse: fishWith('super'),
    });
  }
}
