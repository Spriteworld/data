import BaseItem from './BaseItem.js';

export default class Carbos extends BaseItem {
  constructor() {
    super({
      name: 'Carbos',
      category: 'medicine',
      price: 9800,
      description: 'Raises the base Speed of a Pokémon.',
    });
  }
}
