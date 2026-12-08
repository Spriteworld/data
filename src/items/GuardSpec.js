import BaseItem from './BaseItem.js';

export default class GuardSpec extends BaseItem {
  constructor() {
    super({
      name: 'Guard Spec.',
      category: 'battle',
      battleUsage: 'other',
      aliases: ['Guard Spec', 'GuardSpec'],
      price: 700,
      description: 'Prevents stat reduction for 5 turns in battle.',
    });
  }
}
