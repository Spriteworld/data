import BaseItem from './BaseItem.js';

export default class PokeFlute extends BaseItem {
  constructor() {
    super({
      name: 'Poké Flute',
      category: 'key',
      aliases: ['PokeFlute'],
      description: 'A flute that awakens sleeping Pokémon.',
    });
  }
}
