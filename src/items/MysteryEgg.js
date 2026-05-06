import BaseItem from './BaseItem.js';

export default class MysteryEgg extends BaseItem {
  constructor() {
    super({
      name: 'Mystery Egg',
      category: 'key',
      description: 'A mysterious Egg obtained from Mr. Pokémon.',
    });
  }
}
