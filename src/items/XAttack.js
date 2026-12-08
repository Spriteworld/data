import BaseItem from './BaseItem.js';

export default class XAttack extends BaseItem {
  constructor() {
    super({
      name: 'X Attack',
      category: 'battle',
      battleUsage: 'other',
      price: 500,
      description: 'Raises Attack in battle. Wears off if switched out.',
    });
  }
}
