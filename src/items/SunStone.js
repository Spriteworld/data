import BaseItem from './BaseItem.js';

export default class SunStone extends BaseItem {
  constructor() {
    super({
      name: 'Sun Stone',
      category: 'other',
      price: 0,
      description: 'Evolves certain Pokémon. It burns as red as the sun.',
    });
  }
}
