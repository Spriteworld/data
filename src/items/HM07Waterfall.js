import BaseItem from './BaseItem.js';

export default class HM07Waterfall extends BaseItem {
  constructor() {
    super({
      name: 'Waterfall (HM07)',
      category: 'key',
      description: 'Teaches a Pokémon the move Waterfall. Usable outside of battle.',
    });
  }
}
