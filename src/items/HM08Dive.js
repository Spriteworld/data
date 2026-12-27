import BaseItem from './BaseItem.js';

export default class HM08Dive extends BaseItem {
  constructor() {
    super({
      id: 'hm08_dive',
      name: 'Dive (HM08)',
      category: 'hm',
      aliases: ['HM08 Dive', 'HM08Dive'],
      description: 'Teaches a Pokémon the move Dive. Usable outside of battle.',
    });
  }
}
