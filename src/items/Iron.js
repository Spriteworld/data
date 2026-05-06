import BaseItem from './BaseItem.js';

export default class Iron extends BaseItem {
  constructor() {
    super({
      name: 'Iron',
      category: 'medicine',
      price: 9800,
      description: 'Raises the base Defense of a Pokémon.',
    });
  }
}
