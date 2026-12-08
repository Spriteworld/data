import BaseItem from './BaseItem.js';

export default class HM06RockSmash extends BaseItem {
  constructor() {
    super({
      id: 'hm06_rock_smash',
      name: 'Rock Smash (HM06)',
      category: 'key',
      aliases: ['HM06 Rock Smash', 'HM06RockSmash'],
      description: 'Teaches a Pokémon the move Rock Smash. Usable outside of battle.',
    });
  }
}
