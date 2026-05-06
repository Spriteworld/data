import BaseItem from './BaseItem.js';

export default class SecretPotion extends BaseItem {
  constructor() {
    super({
      name: 'SecretPotion',
      category: 'key',
      description: 'A special medicine from Cianwood Pharmacy.',
    });
  }
}
