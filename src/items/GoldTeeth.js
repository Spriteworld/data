import BaseItem from './BaseItem.js';

export default class GoldTeeth extends BaseItem {
  constructor() {
    super({
      name: 'Gold Teeth',
      category: 'key',
      description: 'A set of gold dentures lost by the Safari Zone Warden.',
    });
  }
}
