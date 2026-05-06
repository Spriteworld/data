import BaseItem from './BaseItem.js';

export default class MoonStone extends BaseItem {
  constructor() {
    super({
      name: 'Moon Stone',
      category: 'other',
      price: 0,
      description: 'Evolves certain Pokémon. It is as black as the night sky.',
    });
  }
}
