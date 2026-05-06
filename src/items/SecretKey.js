import BaseItem from './BaseItem.js';

export default class SecretKey extends BaseItem {
  constructor() {
    super({
      name: 'Secret Key',
      category: 'key',
      description: 'The key to the Cinnabar Island Gym\'s entrance.',
    });
  }
}
