import BaseItem from './BaseItem.js';

export default class RainbowWing extends BaseItem {
  constructor() {
    super({
      name: 'Rainbow Wing',
      category: 'key',
      description: 'A mystical rainbow-colored feather from Ho-Oh.',
    });
  }
}
