import BaseItem from './BaseItem.js';

export default class XSpeed extends BaseItem {
  constructor() {
    super({
      name: 'X Speed',
      category: 'battle',
      battleUsage: 'other',
      price: 350,
      description: 'Raises Speed in battle. Wears off if switched out.',
    });
  }
}
