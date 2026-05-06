import BaseItem from './BaseItem.js';

export default class Calcium extends BaseItem {
  constructor() {
    super({
      name: 'Calcium',
      category: 'medicine',
      price: 9800,
      description: 'Raises the base Sp. Atk of a Pokémon.',
    });
  }
}
