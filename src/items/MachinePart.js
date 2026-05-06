import BaseItem from './BaseItem.js';

export default class MachinePart extends BaseItem {
  constructor() {
    super({
      name: 'Machine Part',
      category: 'key',
      description: 'A vital part of the Power Plant generator that was stolen.',
    });
  }
}
