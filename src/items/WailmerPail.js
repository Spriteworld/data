import BaseItem from './BaseItem.js';

export default class WailmerPail extends BaseItem {
  constructor() {
    super({
      name: 'Wailmer Pail',
      category: 'key',
      description: 'A watering pail shaped like a Wailmer. For watering berries.',
    });
  }
}
