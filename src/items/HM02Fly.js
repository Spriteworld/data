import BaseItem from './BaseItem.js';

export default class HM02Fly extends BaseItem {
  constructor() {
    super({
      id: 'hm02_fly',
      name: 'Fly (HM02)',
      category: 'key',
      aliases: ['HM02 Fly', 'HM02Fly'],
      description: 'Teaches a Pokémon the move Fly. Usable outside of battle.',
    });
  }
}
