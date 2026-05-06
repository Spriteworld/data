import BaseItem from './BaseItem.js';

export default class RareCandy extends BaseItem {
  constructor() {
    super({
      name: 'Rare Candy',
      category: 'medicine',
      price: 4800,
      description: 'Raises a Pokémon\'s level by one.',
    });
  }
}
