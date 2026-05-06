import BaseItem from './BaseItem.js';

export default class FireStone extends BaseItem {
  constructor() {
    super({
      name: 'Fire Stone',
      category: 'other',
      price: 2100,
      description: 'Evolves certain Pokémon. It has a fiery orange pattern.',
    });
  }
}
