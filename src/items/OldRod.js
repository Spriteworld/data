import BaseItem from './BaseItem.js';

export default class OldRod extends BaseItem {
  constructor() {
    super({
      name: 'Old Rod',
      category: 'key',
      description: 'An old and beat-up fishing rod. Use by any body of water.',
    });
  }
}
