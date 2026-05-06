import BaseItem from './BaseItem.js';

export default class AcroBike extends BaseItem {
  constructor() {
    super({
      name: 'Acro Bike',
      category: 'key',
      description: 'A trick bike that can hop on narrow rails and ledges.',
    });
  }
}
