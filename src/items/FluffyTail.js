import BaseItem from './BaseItem.js';

export default class FluffyTail extends BaseItem {
  constructor() {
    super({
      name: 'Fluffy Tail',
      category: 'battle',
      battleUsage: 'other',
      price: 1000,
      description: 'Use to flee from any wild Pokémon encounter.',
    });
  }
}
