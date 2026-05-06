import BaseItem from './BaseItem.js';

export default class SacredAsh extends BaseItem {
  constructor() {
    super({
      name: 'Sacred Ash',
      category: 'medicine',
      price: 0,
      description: 'Revives all fainted Pokémon to full HP.',
    });
  }
}
