import BaseItem from './BaseItem.js';

export default class PokeDoll extends BaseItem {
  constructor() {
    super({
      name: 'Poké Doll',
      category: 'battle',
      battleUsage: 'other',
      aliases: ['PokeDoll'],
      price: 1000,
      description: 'Use to flee from any wild Pokémon encounter.',
    });
  }
}
