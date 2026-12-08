import BaseItem from './BaseItem.js';

export default class HM03Surf extends BaseItem {
  constructor() {
    super({
      id: 'hm03_surf',
      name: 'Surf (HM03)',
      category: 'key',
      aliases: ['HM03 Surf', 'HM03Surf'],
      description: 'Teaches a Pokémon the move Surf. Usable outside of battle.',
    });
  }
}
