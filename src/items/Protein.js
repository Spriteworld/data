import BaseItem from './BaseItem.js';

export default class Protein extends BaseItem {
  constructor() {
    super({
      name: 'Protein',
      category: 'medicine',
      price: 9800,
      description: 'Raises the base Attack of a Pokémon.',
    });
  }
}
