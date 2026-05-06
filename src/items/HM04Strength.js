import BaseItem from './BaseItem.js';

export default class HM04Strength extends BaseItem {
  constructor() {
    super({
      name: 'Strength (HM04)',
      category: 'key',
      description: 'Teaches a Pokémon the move Strength. Usable outside of battle.',
    });
  }
}
