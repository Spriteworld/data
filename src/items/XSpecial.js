import BaseItem from './BaseItem.js';

export default class XSpecial extends BaseItem {
  constructor() {
    super({
      name: 'X Special',
      category: 'battle',
      battleUsage: 'other',
      price: 350,
      description: 'Raises Sp. Atk in battle. Wears off if switched out.',
    });
  }
}
