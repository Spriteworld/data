import BaseItem from './BaseItem.js';

export default class Tea extends BaseItem {
  constructor() {
    super({
      name: 'Tea',
      category: 'key',
      description: 'A drink that can be given to the thirsty Saffron gate guards.',
    });
  }
}
