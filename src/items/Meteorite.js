import BaseItem from './BaseItem.js';

export default class Meteorite extends BaseItem {
  constructor() {
    super({
      name: 'Meteorite',
      category: 'key',
      description: 'A meteorite found at Meteor Falls.',
    });
  }
}
