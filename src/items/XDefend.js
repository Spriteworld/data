import BaseItem from './BaseItem.js';

export default class XDefend extends BaseItem {
  constructor() {
    super({
      name: 'X Defend',
      category: 'battle',
      battleUsage: 'other',
      price: 550,
      description: 'Raises Defense in battle. Wears off if switched out.',
    });
  }
}
