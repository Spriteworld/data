import BaseItem from './BaseItem.js';

export default class PPMax extends BaseItem {
  constructor() {
    super({
      name: 'PP Max',
      category: 'medicine',
      price: 9800,
      description: 'Raises the PP of a move to its maximum points.',
    });
  }
}
