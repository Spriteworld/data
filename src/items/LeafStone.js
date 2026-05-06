import BaseItem from './BaseItem.js';

export default class LeafStone extends BaseItem {
  constructor() {
    super({
      name: 'Leaf Stone',
      category: 'other',
      price: 2100,
      description: 'Evolves certain Pokémon. It has a leafy green pattern.',
    });
  }
}
