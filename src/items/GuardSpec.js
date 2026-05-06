import BaseItem from './BaseItem.js';

export default class GuardSpec extends BaseItem {
  constructor() {
    super({
      name: 'Guard Spec.',
      category: 'battle',
      price: 700,
      description: 'Prevents stat reduction for 5 turns in battle.',
    });
  }
}
