import BaseItem from './BaseItem.js';

export default class RedScale extends BaseItem {
  constructor() {
    super({
      name: 'Red Scale',
      category: 'key',
      description: 'A shiny red scale dropped by the red Gyarados.',
    });
  }
}
