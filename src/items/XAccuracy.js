import BaseItem from './BaseItem.js';

export default class XAccuracy extends BaseItem {
  constructor() {
    super({
      name: 'X Accuracy',
      category: 'battle',
      battleUsage: 'other',
      price: 950,
      description: 'Raises Accuracy in battle. Wears off if switched out.',
    });
  }
}
