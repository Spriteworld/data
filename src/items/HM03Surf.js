import BaseItem from './BaseItem.js';

export default class HM03Surf extends BaseItem {
  constructor() {
    super({
      name: 'Surf (HM03)',
      category: 'key',
      description: 'Teaches a Pokémon the move Surf. Usable outside of battle.',
    });
  }
}
