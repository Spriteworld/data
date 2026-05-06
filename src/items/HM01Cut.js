import BaseItem from './BaseItem.js';

export default class HM01Cut extends BaseItem {
  constructor() {
    super({
      name: 'Cut (HM01)',
      category: 'key',
      description: 'Teaches a Pokémon the move Cut. Usable outside of battle.',
    });
  }
}
