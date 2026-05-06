import BaseItem from './BaseItem.js';

export default class ShoalSalt extends BaseItem {
  constructor() {
    super({
      name: 'Shoal Salt',
      category: 'other',
      price: 0,
      description: 'Salt gathered from deep within Shoal Cave. Used to make Shell Bells.',
    });
  }
}
