import BaseItem from './BaseItem.js';

export default class Scanner extends BaseItem {
  constructor() {
    super({
      name: 'Scanner',
      category: 'key',
      description: 'A device found in the Abandoned Ship. Captain Stern wants it.',
    });
  }
}
