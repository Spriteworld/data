import BaseItem from './BaseItem.js';

export default class ClearBell extends BaseItem {
  constructor() {
    super({
      name: 'Clear Bell',
      category: 'key',
      description: 'A transparent bell with a beautiful ring. Attracts Ho-Oh.',
    });
  }
}
