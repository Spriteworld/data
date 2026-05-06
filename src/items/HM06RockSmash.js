import BaseItem from './BaseItem.js';

export default class HM06RockSmash extends BaseItem {
  constructor() {
    super({
      name: 'Rock Smash (HM06)',
      category: 'key',
      description: 'Teaches a Pokémon the move Rock Smash. Usable outside of battle.',
    });
  }
}
