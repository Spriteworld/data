import BaseItem from './BaseItem.js';

export default class MagmaEmblem extends BaseItem {
  constructor() {
    super({
      name: 'Magma Emblem',
      category: 'key',
      description: 'An emblem that opens the passage to Team Magma\'s hideout.',
    });
  }
}
