import BaseItem from './BaseItem.js';

export default class SilverWing extends BaseItem {
  constructor() {
    super({
      name: 'Silver Wing',
      category: 'key',
      description: 'A mystical silver-colored feather from Lugia.',
    });
  }
}
