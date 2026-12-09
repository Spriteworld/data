import BaseItem from './BaseItem.js';

export default class PPUp extends BaseItem {
  constructor() {
    super({
      name: 'PP Up',
      category: 'medicine',
      price: 9800,
      description: 'Raises the maximum PP of a selected move.',
    });
  }
}
