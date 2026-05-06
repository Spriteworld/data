import BaseItem from './BaseItem.js';

export default class ContestPass extends BaseItem {
  constructor() {
    super({
      name: 'Contest Pass',
      category: 'key',
      description: 'A pass required for entering Pokémon Contests.',
    });
  }
}
