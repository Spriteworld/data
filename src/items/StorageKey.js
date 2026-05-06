import BaseItem from './BaseItem.js';

export default class StorageKey extends BaseItem {
  constructor() {
    super({
      name: 'Storage Key',
      category: 'key',
      description: 'A key to the storage room in the Abandoned Ship.',
    });
  }
}
