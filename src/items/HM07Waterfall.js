import BaseItem from './BaseItem.js';

export default class HM07Waterfall extends BaseItem {
  constructor() {
    super({
      id: 'hm07_waterfall',
      name: 'Waterfall (HM07)',
      category: 'key',
      aliases: ['HM07 Waterfall', 'HM07Waterfall'],
      description: 'Teaches a Pokémon the move Waterfall. Usable outside of battle.',
    });
  }
}
