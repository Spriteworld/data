import BaseItem from './BaseItem.js';

export default class Zinc extends BaseItem {
  constructor() {
    super({
      name: 'Zinc',
      category: 'medicine',
      price: 9800,
      description: 'Raises the base Sp. Def of a Pokémon.',
    });
  }
}
