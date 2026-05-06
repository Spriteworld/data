import BaseItem from './BaseItem.js';

export default class SquirtBottle extends BaseItem {
  constructor() {
    super({
      name: 'SquirtBottle',
      category: 'key',
      description: 'A bottle used for watering plants. Makes odd trees react.',
    });
  }
}
