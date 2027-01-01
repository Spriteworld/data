import BaseItem from './BaseItem.js';

export default class TmCase extends BaseItem {
  constructor() {
    super({
      name: 'TM Case',
      category: 'key',
      description: 'A convenient case that holds TMs and HMs.',
      onUse: (field) => {
        field.openCase('tm-case');
        return true;
      },
    });
  }
}
