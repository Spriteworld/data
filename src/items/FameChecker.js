import BaseItem from './BaseItem.js';

export default class FameChecker extends BaseItem {
  constructor() {
    super({
      name: 'Fame Checker',
      category: 'key',
      description: 'Stores information on famous people for instant recall.',
      onUse: (field) => {
        field.openFameChecker();
        return true;
      },
    });
  }
}
