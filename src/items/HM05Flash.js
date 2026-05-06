import BaseItem from './BaseItem.js';

export default class HM05Flash extends BaseItem {
  constructor() {
    super({
      name: 'Flash (HM05)',
      category: 'key',
      description: 'Teaches a Pokémon the move Flash. Usable outside of battle.',
    });
  }
}
