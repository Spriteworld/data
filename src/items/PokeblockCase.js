import BaseItem from './BaseItem.js';

export default class PokeblockCase extends BaseItem {
  constructor() {
    super({
      name: 'Pokéblock Case',
      category: 'key',
      description: 'A case for storing Pokéblocks made at Berry Blenders.',
    });
  }
}
