import BaseItem from './BaseItem.js';

export default class PokeDoll extends BaseItem {
  constructor() {
    super({
      name: 'Poké Doll',
      category: 'battle',
      price: 1000,
      description: 'Use to flee from any wild Pokémon encounter.',
    });
  }
}
