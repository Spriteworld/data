import BaseItem from './BaseItem.js';

export default class Bicycle extends BaseItem {
  constructor() {
    super({
      name: 'Bicycle',
      category: 'key',
      description: 'A folding bike that enables faster travel.',
    });
  }
}
