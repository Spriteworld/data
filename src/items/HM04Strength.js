import BaseItem from './BaseItem.js';

export default class HM04Strength extends BaseItem {
  constructor() {
    super({
      id: 'hm04_strength',
      name: 'Strength (HM04)',
      category: 'key',
      aliases: ['HM04 Strength', 'HM04Strength'],
      description: 'Teaches a Pokémon the move Strength. Usable outside of battle.',
    });
  }
}
