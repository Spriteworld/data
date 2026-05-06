import BaseItem from './BaseItem.js';

export default class WaterStone extends BaseItem {
  constructor() {
    super({
      name: 'Water Stone',
      category: 'other',
      price: 2100,
      description: 'Evolves certain Pokémon. It has a clear blue pattern.',
    });
  }
}
