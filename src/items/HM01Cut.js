import BaseItem from './BaseItem.js';

export default class HM01Cut extends BaseItem {
  constructor() {
    super({
      id: 'hm01_cut',
      name: 'Cut (HM01)',
      category: 'key',
      aliases: ['HM01 Cut', 'HM01Cut'],
      description: 'Teaches a Pokémon the move Cut. Usable outside of battle.',
    });
  }
}
