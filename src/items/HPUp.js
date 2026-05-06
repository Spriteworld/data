import BaseItem from './BaseItem.js';

export default class HPUp extends BaseItem {
  constructor() {
    super({
      name: 'HP Up',
      category: 'medicine',
      price: 9800,
      description: 'Raises the base HP of a Pokémon.',
    });
  }
}
