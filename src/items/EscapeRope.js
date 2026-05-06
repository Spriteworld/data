import BaseItem from './BaseItem.js';

export default class EscapeRope extends BaseItem {
  constructor() {
    super({
      name: 'Escape Rope',
      category: 'other',
      price: 550,
      description: 'Escape instantly from a cave.',
    });
  }
}
