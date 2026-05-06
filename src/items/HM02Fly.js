import BaseItem from './BaseItem.js';

export default class HM02Fly extends BaseItem {
  constructor() {
    super({
      name: 'Fly (HM02)',
      category: 'key',
      description: 'Teaches a Pokémon the move Fly. Usable outside of battle.',
    });
  }
}
