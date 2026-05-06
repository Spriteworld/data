import BaseItem from './BaseItem.js';

export default class ThunderStone extends BaseItem {
  constructor() {
    super({
      name: 'Thunder Stone',
      category: 'other',
      price: 2100,
      description: 'Evolves certain Pokémon. It has a thunderbolt pattern.',
    });
  }
}
