import BaseItem from './BaseItem.js';

export default class BasementKey extends BaseItem {
  constructor() {
    super({
      name: 'Basement Key',
      category: 'key',
      description: 'A key that opens a door in the Goldenrod Tunnel.',
    });
  }
}
