import BaseItem from './BaseItem.js';

export default class Letter extends BaseItem {
  constructor() {
    super({
      name: 'Letter',
      category: 'key',
      description: 'A letter to Steven from the President of Devon Corporation.',
    });
  }
}
