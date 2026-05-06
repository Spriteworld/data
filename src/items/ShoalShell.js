import BaseItem from './BaseItem.js';

export default class ShoalShell extends BaseItem {
  constructor() {
    super({
      name: 'Shoal Shell',
      category: 'other',
      price: 0,
      description: 'A shell found deep within Shoal Cave. Used to make Shell Bells.',
    });
  }
}
