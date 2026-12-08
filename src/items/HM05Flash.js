import BaseItem from './BaseItem.js';

export default class HM05Flash extends BaseItem {
  constructor() {
    super({
      id: 'hm05_flash',
      name: 'Flash (HM05)',
      category: 'key',
      aliases: ['HM05 Flash', 'HM05Flash'],
      description: 'Teaches a Pokémon the move Flash. Usable outside of battle.',
    });
  }
}
